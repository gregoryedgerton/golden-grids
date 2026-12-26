// The React-free entry: `@gifcommit/golden-grids/core`.
//
// The model and the camera, with no renderer. Nothing reachable from this file
// may import `react`, `react-dom`, `react-native` or any other package — that is
// what lets a project with no React (a build script, a static-site generator, a
// Vue or Svelte app, a custom renderer) import the layout numbers under plain
// Node. `core.test.ts` walks this file's import graph to hold that line, and
// `scripts/smoke-core.mjs` proves it on the packed tarball.
//
// `computeRenderModel` is the function every renderer in this repo is built on
// (web, React Native, and the fixtures the Swift and Kotlin ports assert
// against). Its return shape is public API from this entry: `render-model.json`
// has pinned it since the model was introduced.
export { computeRenderModel } from "../utils/renderModel";
export type {
  RenderModel,
  RenderModelInput,
  RenderSlot,
  RenderPlaceholder,
  Rect,
  FillColor,
  PlacementValue,
} from "../utils/renderModel";
export { generateGoldenGridLayout } from "../utils/gridGenerator";
export type { Square, GridLayout } from "../utils/gridGenerator";
export {
  spiralCamera,
  toCssTransform,
  spiralWindow,
  windowFadeDepth,
  spiralEye,
  focusIndexAt,
  trailToRotateDeg,
  trailForRotation,
  toNativeTransform,
  tileTransform,
  toCssTileTransform,
  tileOnScreen,
  toNativeTileTransform,
  contentTransform,
  toCssContentTransform,
  toNativeContentTransform,
} from "../utils/spiralCamera";
export type {
  SpiralCameraOptions,
  SpiralCameraFrame,
  SpiralWindowOptions,
  SpiralWindow,
  SpiralTrail,
  NativeTransform,
  TileTransform,
  ContentTransform,
  ContentTransformOptions,
} from "../utils/spiralCamera";
