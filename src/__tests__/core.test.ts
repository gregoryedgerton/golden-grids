import * as fs from "fs";
import * as path from "path";
import * as ts from "typescript";
import * as core from "../core";
import * as main from "../index";
import * as native from "../native";
import * as renderModel from "../utils/renderModel";
import type {
  FillColor,
  GridLayout,
  PlacementValue,
  Rect,
  RenderModel,
  RenderModelInput,
  RenderPlaceholder,
  RenderSlot,
  SpiralCameraFrame,
  Square,
} from "../core";
import { FIXTURE_CASES } from "../__fixtures__/cases";

// The main entry imports the library's stylesheet, which Jest cannot parse.
jest.mock("../styles/grid.css", () => ({}));

const SRC = path.join(__dirname, "..");
const ENTRY = path.join(SRC, "core", "index.ts");
const REPO = path.join(SRC, "..");

// The renderers. Everything else the main entry exports is framework-free and
// belongs on /core too.
const COMPONENTS = ["GoldenBox", "GoldenGrid"];

describe("/core — what it exports", () => {
  test("the model, the layout and the whole camera, and no component", () => {
    expect(Object.keys(core).sort()).toEqual([
      "computeRenderModel",
      "contentTransform",
      "focusIndexAt",
      "generateGoldenGridLayout",
      "spiralCamera",
      "spiralEye",
      "spiralWindow",
      "tileOnScreen",
      "tileTransform",
      "toCssContentTransform",
      "toCssTileTransform",
      "toCssTransform",
      "toNativeContentTransform",
      "toNativeTileTransform",
      "toNativeTransform",
      "trailForRotation",
      "trailToRotateDeg",
      "windowFadeDepth",
    ]);
  });

  // Derived from the other entries rather than listed, so a framework-free
  // export added to the main entry later fails here until /core carries it.
  test.each([
    ["main", main as Record<string, unknown>],
    ["/native", native as Record<string, unknown>],
  ])("carries every framework-free export of the %s entry, as the same function", (_name, entry) => {
    const frameworkFree = Object.keys(entry).filter((key) => !COMPONENTS.includes(key));
    expect(frameworkFree.length).toBeGreaterThan(0);
    for (const key of frameworkFree) {
      expect((core as Record<string, unknown>)[key]).toBe(entry[key]);
    }
    expect(Object.keys(core).sort()).toEqual([...frameworkFree, "computeRenderModel"].sort());
    // The renderers stay where they are, and off /core.
    for (const key of COMPONENTS) {
      expect(entry[key]).toBeDefined();
      expect(core).not.toHaveProperty(key);
    }
  });

  test("computeRenderModel is the function the renderers are built on", () => {
    expect(core.computeRenderModel).toBe(renderModel.computeRenderModel);
  });

  test("its types describe the model, the layout and a camera frame", () => {
    // Compile-time: ts-jest type-checks this file, so a type missing from the
    // entry fails the suite. The assertions pin the values the types describe.
    const placement: PlacementValue = "bottom";
    const input: RenderModelInput = { from: 3, to: 5, color: "#7f7ec7", placement };
    const model: RenderModel = core.computeRenderModel(input);
    const slot: RenderSlot = model.slots[model.slots.length - 1];
    const rect: Rect = slot.rect;
    const fill: FillColor = slot.color;
    const placeholder: RenderPlaceholder | null = model.placeholder;
    const layout: GridLayout = core.generateGoldenGridLayout([1, 1, 2, 3, 5]);
    const square: Square = layout.squares[layout.squares.length - 1];
    const frame: SpiralCameraFrame = core.spiralCamera(layout, 0, 800, 600);

    expect(model.kind).toBe("grid");
    // `slots` run smallest to largest: the last one is the largest box, and it
    // is the one the first child fills.
    expect(slot.childIndex).toBe(0);
    expect(rect.width).toBeGreaterThan(model.slots[0].rect.width);
    expect(fill).toMatchObject({ kind: "hsl" });
    expect(placeholder).toMatchObject({ color: { kind: "raw", value: "#7f7ec7" } });
    expect(square.size).toBe(5);
    expect(Object.values(frame).every(Number.isFinite)).toBe(true);
  });
});

describe("/core — the model it returns", () => {
  const committed: Record<string, { input: RenderModelInput; model: RenderModel }> = JSON.parse(
    fs.readFileSync(path.join(SRC, "__fixtures__", "render-model.json"), "utf8")
  );

  test.each(FIXTURE_CASES)("$name is the model the golden master describes", (c) => {
    expect(core.computeRenderModel(committed[c.name].input)).toEqual(committed[c.name].model);
  });
});

describe("/core — React-free", () => {
  /** Every specifier `file` imports, re-exports or requires — type-only ones
   *  included, since those end up in the shipped declarations. */
  function specifiers(file: string): string[] {
    return ts.preProcessFile(fs.readFileSync(file, "utf8"), true, true).importedFiles.map(
      (imported) => imported.fileName
    );
  }

  function resolve(from: string, specifier: string): string {
    const base = path.resolve(path.dirname(from), specifier);
    // `base` itself covers an import that names its extension (the stylesheet).
    const found = [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")].find(
      (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    );
    if (!found) throw new Error(`${specifier}, imported by ${from}, does not resolve to a source file`);
    return found;
  }

  /** Walk the import graph from `entry`; return the files and the packages it reaches. */
  function graph(entry: string): { files: string[]; packages: string[] } {
    const files = new Set<string>();
    const packages = new Set<string>();
    const queue = [entry];
    while (queue.length) {
      const file = queue.pop() as string;
      if (files.has(file)) continue;
      files.add(file);
      for (const specifier of specifiers(file)) {
        if (specifier.startsWith(".")) queue.push(resolve(file, specifier));
        else packages.add(specifier);
      }
    }
    return {
      files: [...files].map((file) => path.relative(SRC, file)).sort(),
      packages: [...packages].sort(),
    };
  }

  test("nothing reachable from the entry imports a package — not react, not anything", () => {
    const reached = graph(ENTRY);
    expect(reached.packages).toEqual([]);
    // The walk really walked: the model, the layout and the camera are in it.
    expect(reached.files).toEqual(
      expect.arrayContaining(["core/index.ts", "utils/renderModel.ts", "utils/gridGenerator.ts", "utils/spiralCamera.ts"])
    );
  });

  test("the same walk does find react behind the main entry", () => {
    // The control: proof the walk can see a package import when there is one.
    expect(graph(path.join(SRC, "index.ts")).packages).toContain("react");
  });

  test("an import that resolves to no source file is an error, not a silent pass", () => {
    expect(() => resolve(ENTRY, "./no-such-module")).toThrow(/does not resolve to a source file/);
  });

  describe("at load", () => {
    afterEach(() => {
      jest.dontMock("react");
      jest.dontMock("react/jsx-runtime");
      jest.resetModules();
    });

    test("loads and computes with react unavailable; the main entry does not", () => {
      jest.isolateModules(() => {
        const unavailable = (name: string) => () => {
          throw new Error(`${name} was loaded`);
        };
        jest.doMock("react", unavailable("react"));
        jest.doMock("react/jsx-runtime", unavailable("react/jsx-runtime"));

        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const isolated: typeof core = require("../core");
        expect(isolated.computeRenderModel({ from: 1, to: 4 }).slots).toHaveLength(4);
        // The control: the same conditions do stop an entry that needs React.
        expect(() => require("../index")).toThrow(/react(\/jsx-runtime)? was loaded/);
      });
    });
  });
});

describe("/core — how the package offers it", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(REPO, "package.json"), "utf8"));

  test("the exports map resolves types first, then import and require", () => {
    // Order matters: a resolver takes the first condition that matches, and
    // TypeScript matches "import" too — "types" has to come before it.
    expect(Object.keys(pkg.exports["./core"])).toEqual(["types", "import", "require"]);
    for (const target of Object.values<string>(pkg.exports["./core"])) {
      expect(target).toMatch(/^\.\/dist\/core\//);
    }
    // Node reads `.js` as CommonJS in this package (it has no "type": "module"),
    // so the two builds carry the extension that says what they are.
    expect(pkg.exports["./core"].import).toMatch(/\.mjs$/);
    expect(pkg.exports["./core"].require).toMatch(/\.cjs$/);
  });

  test("older TypeScript resolution, which ignores exports, finds the same types", () => {
    expect(pkg.typesVersions["*"].core).toEqual([pkg.exports["./core"].types.replace(/^\.\//, "")]);
  });

  test("react is an optional peer, so a project without it installs nothing extra", () => {
    expect(pkg.peerDependenciesMeta.react).toEqual({ optional: true });
    expect(pkg.dependencies).toBeUndefined();
  });

  test("the other entries are offered as before", () => {
    expect(pkg.exports["."]).toEqual({
      import: "./dist/golden-grids.es.js",
      require: "./dist/golden-grids.cjs.js",
      types: "./dist/index.d.ts",
    });
    expect(pkg.exports["./native"]).toEqual({
      types: "./dist/native/types/native/index.d.ts",
      "react-native": "./dist/native/golden-grids-native.es.js",
      import: "./dist/native/golden-grids-native.es.js",
      require: "./dist/native/golden-grids-native.cjs.js",
    });
  });
});
