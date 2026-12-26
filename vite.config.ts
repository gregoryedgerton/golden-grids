import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import cssInjectedByJs from "vite-plugin-css-injected-by-js";
import path from "path";

const isDemo = !!process.env.VITE_BUILD_DEMO;
const isNative = !!process.env.VITE_BUILD_NATIVE;
const isCore = !!process.env.VITE_BUILD_CORE;

const exampleAlias = {
  "@gifcommit/golden-grids": path.resolve(__dirname, "src/index.ts"),
};

export default defineConfig(({ command }) => {
  if (isNative) {
    // React Native entry → dist/native. No CSS injection (RN has no CSS);
    // react-native is left external for the consumer's Metro bundler.
    return {
      // No dts plugin here: vite-plugin-dts' rollupTypes re-rolls the web `types`
      // entry. Native .d.ts is emitted by `tsc -p tsconfig.native.json` instead
      // (see build:native), which preserves the real `import from "react-native"`.
      plugins: [react()],
      build: {
        outDir: "dist/native",
        emptyOutDir: false, // keep the web build's dist/ output intact
        copyPublicDir: false, // RN bundle doesn't need the web demo's public/ assets
        lib: {
          entry: "src/native/index.ts",
          fileName: (format) => `golden-grids-native.${format}.js`,
          formats: ["es", "cjs"],
        },
        rollupOptions: {
          external: ["react", "react/jsx-runtime", "react-native"],
        },
      },
    };
  }

  if (isCore) {
    // React-free entry → dist/core. The model and the camera only: no React
    // plugin (there is no JSX to compile), no CSS injection (there is no CSS),
    // and NOTHING external — the entry has no dependencies, so a bundle that
    // came out with an import in it would be a bug (scripts/smoke-core.mjs
    // fails the build's check if one appears).
    //
    // The files are .mjs and .cjs on purpose. This package has no
    // `"type": "module"`, so Node reads a `.js` file as CommonJS; the explicit
    // extensions are what let `import` and `require` both work under plain
    // Node, which is where this entry is for.
    return {
      build: {
        outDir: "dist/core",
        emptyOutDir: false, // keep the web and native builds' output intact
        copyPublicDir: false,
        lib: {
          entry: "src/core/index.ts",
          fileName: (format: string) => `golden-grids-core.${format === "es" ? "mjs" : "cjs"}`,
          formats: ["es", "cjs"],
        },
      },
    };
  }

  if (isDemo) {
    return {
      plugins: [react()],
      root: "example",
      base: "/golden-grids/",
      resolve: { alias: exampleAlias },
      build: {
        outDir: "../dist-demo",
        emptyOutDir: true,
      },
    };
  }

  return {
    plugins: [
      react(),
      dts({ rollupTypes: true }),
      cssInjectedByJs(),
    ],
    root: command === "serve" ? "example" : ".",
    resolve: command === "serve" ? { alias: exampleAlias } : {},
    server: {
      open: true,
      port: 5173,
    },
    build: {
      copyPublicDir: false, // public/ contains demo assets, not library exports
      lib: {
        entry: "src/index.ts",
        name: "GoldenGrids",
        fileName: (format) => `golden-grids.${format}.js`,
        formats: ["es", "cjs"],
      },
      rollupOptions: {
        // react/jsx-runtime (and its dev variant) MUST be external alongside
        // react itself: bundling it bakes in the building React's internals —
        // the 4.2.0 bundle inlined React 18's dev jsx-runtime, which touches
        // __SECRET_INTERNALS at module init and crashes under React 19 before
        // a consumer can reach even the framework-free exports. The native
        // build already externalized it; the web build now matches.
        external: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
        output: {
          globals: {
            react: "React",
            "react-dom": "ReactDOM",
          },
        },
      },
    },
  };
});
