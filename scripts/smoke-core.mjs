#!/usr/bin/env node
// Smoke test for the React-free entry, `@gifcommit/golden-grids/core`.
//
// The unit tests exercise the SOURCE. This exercises what a consumer gets: it
// packs the built package, installs the tarball into an empty project that has
// no React, and imports `/core` under plain Node — as an ES module and as
// CommonJS — then type-checks a consumer file against the shipped declarations.
//
// Run after a build:   npm run build && npm run test:smoke
//
// It checks, in order:
//   1. the built bundles import nothing at all (so nothing from react,
//      react-dom or react-native),
//   2. the shipped declarations reference no package either,
//   3. the tarball installs into an empty project and brings nothing with it,
//   4. `import` and `require` of `/core` both work, export the same names, and
//      `computeRenderModel` returns the model the golden master describes,
//   5. the types resolve with no `@types/react` and no DOM lib, under both
//      TypeScript resolution modes a consumer may be on.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const core = pkg.exports["./core"];
const fixtures = path.join(root, "src", "__fixtures__", "render-model.json");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

const step = (label) => console.log(`ok  ${label}`);

/** Every module specifier a file imports, re-exports or requires. */
function specifiers(source) {
  const found = new Set();
  const patterns = [
    /\b(?:import|export)\b[^'"`;]*?\bfrom\s*["']([^"']+)["']/g, // import x from "y" / export … from "y"
    /\bimport\s*["']([^"']+)["']/g, // import "y"
    /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g, // import("y")
    /\brequire\s*\(\s*["']([^"']+)["']\s*\)/g, // require("y")
  ];
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) found.add(match[1]);
  }
  return [...found];
}

function run(command, args, cwd) {
  try {
    return execFileSync(command, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    throw new Error(`${command} ${args.join(" ")} failed in ${cwd}\n${output}`);
  }
}

// --- 0. the build is there -------------------------------------------------
for (const file of [core.types, core.import, core.require]) {
  assert.ok(
    fs.existsSync(path.join(root, file)),
    `${file} is missing — run \`npm run build\` before \`npm run test:smoke\``
  );
}

// --- 1. the bundles import nothing ------------------------------------------
for (const file of [core.import, core.require]) {
  const imported = specifiers(fs.readFileSync(path.join(root, file), "utf8"));
  assert.deepEqual(imported, [], `${file} must import nothing, found: ${imported.join(", ")}`);
}
step("the /core bundles import nothing (no react, react-dom or react-native)");

// --- 2. the declarations reference no package --------------------------------
{
  const seen = new Set();
  const queue = [path.join(root, core.types)];
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    for (const specifier of specifiers(fs.readFileSync(file, "utf8"))) {
      assert.ok(
        specifier.startsWith("."),
        `${path.relative(root, file)} references the package "${specifier}"`
      );
      queue.push(path.resolve(path.dirname(file), `${specifier}.d.ts`));
    }
  }
  step(`the /core declarations (${seen.size} files) reference no package`);
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), "golden-grids-core-smoke-"));
try {
  // --- 3. pack, and install into an empty project ---------------------------
  // --ignore-scripts: `prepack` would rebuild; this tests the build that exists.
  const packed = JSON.parse(
    run(npm, ["pack", "--ignore-scripts", "--json", "--pack-destination", work], root)
  )[0];
  const shipped = packed.files.map((file) => file.path);
  for (const file of [core.types, core.import, core.require]) {
    assert.ok(shipped.includes(file.replace(/^\.\//, "")), `${file} is not in the tarball`);
  }

  const project = path.join(work, "project");
  fs.mkdirSync(project);
  fs.writeFileSync(
    path.join(project, "package.json"),
    JSON.stringify({ name: "golden-grids-core-smoke", version: "0.0.0", private: true }) + "\n"
  );
  // --offline: there is nothing to fetch. If installing ever needs the
  // registry, a dependency has crept in and this is where it shows.
  run(
    npm,
    ["install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", path.join(work, packed.filename)],
    project
  );
  const installed = Object.keys(
    JSON.parse(fs.readFileSync(path.join(project, "node_modules", ".package-lock.json"), "utf8")).packages
  );
  assert.deepEqual(
    installed,
    [`node_modules/${pkg.name}`],
    `installing ${pkg.name} must install nothing else, got: ${installed.join(", ")}`
  );
  step(`the tarball installs alone into an empty project (${shipped.length} files, no React)`);

  // --- 4. import and require under plain Node -------------------------------
  // The same checks in both module systems. Each prints its export names so
  // the two can be compared here.
  const checks = `
    assert.throws(() => resolveFrom("react"), "react must not be resolvable from this project");
    const fixtures = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
    const names = Object.keys(fixtures);
    assert.ok(names.length > 0, "the golden master has no cases");
    for (const name of names) {
      const model = JSON.parse(JSON.stringify(core.computeRenderModel(fixtures[name].input)));
      assert.deepStrictEqual(model, fixtures[name].model, "computeRenderModel drifted from the golden master: " + name);
    }
    const layout = core.generateGoldenGridLayout([1, 1, 2, 3, 5]);
    assert.strictEqual(layout.squares.length, 5);
    const frame = core.spiralCamera(layout, 0, 800, 600);
    assert.ok(Object.values(frame).every(Number.isFinite), "spiralCamera returned a non-finite frame");
    console.log(JSON.stringify(Object.keys(core).filter((key) => key !== "default").sort()));
  `;
  fs.writeFileSync(
    path.join(project, "esm.mjs"),
    `import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import * as core from "${pkg.name}/core";
const resolveFrom = createRequire(import.meta.url).resolve;
${checks}`
  );
  fs.writeFileSync(
    path.join(project, "cjs.cjs"),
    `const assert = require("node:assert/strict");
const fs = require("node:fs");
const core = require("${pkg.name}/core");
const resolveFrom = require.resolve;
${checks}`
  );
  const esmNames = JSON.parse(run(process.execPath, ["esm.mjs", fixtures], project));
  const cjsNames = JSON.parse(run(process.execPath, ["cjs.cjs", fixtures], project));
  assert.deepEqual(esmNames, cjsNames, "import and require of /core must export the same names");
  assert.ok(esmNames.includes("computeRenderModel"));
  step(`import and require of /core work under Node ${process.versions.node} and match the golden master (${esmNames.length} exports)`);

  // --- 5. the types resolve for a consumer ----------------------------------
  // "types": [] and no DOM lib: nothing ambient, so a declaration that leaned
  // on @types/react or on the browser would fail here. skipLibCheck is off so
  // the shipped .d.ts files are checked themselves.
  const consumer = `
import { computeRenderModel, generateGoldenGridLayout, spiralCamera } from "${pkg.name}/core";
import type {
  RenderModel, RenderModelInput, RenderSlot, RenderPlaceholder, Rect, FillColor, PlacementValue,
  GridLayout, Square, SpiralCameraFrame,
} from "${pkg.name}/core";

const placement: PlacementValue = "bottom";
const input: RenderModelInput = { from: 1, to: 5, placement };
const model: RenderModel = computeRenderModel(input);
const slot: RenderSlot | undefined = model.slots[0];
const rect: Rect | undefined = slot?.rect;
const fill: FillColor | undefined = slot?.color;
const placeholder: RenderPlaceholder | null = model.placeholder;
const layout: GridLayout = generateGoldenGridLayout([1, 1, 2, 3]);
const square: Square | undefined = layout.squares[0];
const frame: SpiralCameraFrame = spiralCamera(layout, 0, 800, 600);
export const used = [rect, fill, placeholder, square, frame];
`;
  const tsc = path.join(root, "node_modules", "typescript", "bin", "tsc");
  const modes = [
    // Reads "exports" — the "types" condition, from an ES module importer…
    { name: "node16, import", file: "consumer.mts", module: "node16", moduleResolution: "node16" },
    // …and from a CommonJS importer.
    { name: "node16, require", file: "consumer.cts", module: "node16", moduleResolution: "node16" },
    // Ignores "exports" — found through "typesVersions".
    { name: "node (classic)", file: "consumer.ts", module: "commonjs", moduleResolution: "node" },
  ];
  for (const mode of modes) {
    fs.writeFileSync(path.join(project, mode.file), consumer);
    const config = `tsconfig.${mode.file}.json`;
    fs.writeFileSync(
      path.join(project, config),
      JSON.stringify({
        compilerOptions: {
          module: mode.module,
          moduleResolution: mode.moduleResolution,
          target: "es2017",
          lib: ["es2017"],
          types: [],
          strict: true,
          noEmit: true,
          skipLibCheck: false,
        },
        files: [mode.file],
      })
    );
    run(process.execPath, [tsc, "-p", config], project);
  }
  step(`the /core types resolve without @types/react or the DOM lib (${modes.map((mode) => mode.name).join("; ")})`);
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}

console.log("\n/core smoke test passed");
