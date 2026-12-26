# [5.1.0](https://github.com/gregoryedgerton/golden-grids/compare/v5.0.1...v5.1.0) (2026-12-26)


### Features

* **core:** add a react-free /core entry that exports computeRenderModel ([#94](https://github.com/gregoryedgerton/golden-grids/issues/94)) ([4dc3ac2](https://github.com/gregoryedgerton/golden-grids/commit/4dc3ac2a24d0de67d65fd235f8fc6de5fac7059c)), closes [#49](https://github.com/gregoryedgerton/golden-grids/issues/49)

## [5.0.1](https://github.com/gregoryedgerton/golden-grids/compare/v5.0.0...v5.0.1) (2026-12-23)


### Bug Fixes

* exclude demo assets from the library package ([#45](https://github.com/gregoryedgerton/golden-grids/issues/45)) ([30fcd3b](https://github.com/gregoryedgerton/golden-grids/commit/30fcd3b8482a1090cccd92bddb3033275ef1a4a5))
* warn about discarded GoldenGrid children in development ([#46](https://github.com/gregoryedgerton/golden-grids/issues/46)) ([8141ee9](https://github.com/gregoryedgerton/golden-grids/commit/8141ee9db74dc8b0269dc9c3525a95f35c10682c))

# [5.0.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.11.0...v5.0.0) (2026-08-22)


* feat!: the tail is a boolean — drop the ramp's knobs ([abbd979](https://github.com/gregoryedgerton/golden-grids/commit/abbd97971a4dcf072179b0b0f60fccd0d3e381d5))


### BREAKING CHANGES

* `SpiralWindowOptions.holdSteps`, `.fadeSteps` and `.ease`
are removed. Consumers passing them get a type error and the fixed ramp;
there is no equivalent, by design. `fade` is unaffected.

# [4.11.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.10.0...v4.11.0) (2026-08-22)


### Features

* add tileOnScreen, and let a solid tail keep its squares ([6b840fd](https://github.com/gregoryedgerton/golden-grids/commit/6b840fddec7a9d6fb37f522c8663f4eec4d790c1))

# [4.10.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.9.0...v4.10.0) (2026-08-22)


### Features

* make the spiral dial's fading tail optional, with an eased ramp ([54aa81f](https://github.com/gregoryedgerton/golden-grids/commit/54aa81f916fcaaeea30980ed1450504fe9e7c1e9))

# [4.9.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.8.0...v4.9.0) (2026-08-19)


### Features

* **android:** Interactive Experiences parity for the Spiral screen ([#35](https://github.com/gregoryedgerton/golden-grids/issues/35)) ([4f84acf](https://github.com/gregoryedgerton/golden-grids/commit/4f84acf818ead6306fe41528d8aeca7e10a55d10))

# [4.8.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.7.0...v4.8.0) (2026-08-19)


### Features

* **demo:** Interactive Experiences title, DUO/TRIO/QUAD sets ([#34](https://github.com/gregoryedgerton/golden-grids/issues/34)) ([fe14e18](https://github.com/gregoryedgerton/golden-grids/commit/fe14e182d1da19a6d9782799592e78e5b0663e33)), closes [#32](https://github.com/gregoryedgerton/golden-grids/issues/32)

# [4.7.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.6.0...v4.7.0) (2026-08-18)


### Features

* **demo:** number filters replace the slider, longer inertia ([#33](https://github.com/gregoryedgerton/golden-grids/issues/33)) ([333d427](https://github.com/gregoryedgerton/golden-grids/commit/333d427d83cb5516958d54ef333802deba1e0f58))

# [4.6.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.5.1...v4.6.0) (2026-08-18)


### Features

* per-tile transforms and an asymmetric window, library-side ([#30](https://github.com/gregoryedgerton/golden-grids/issues/30)) ([e683a57](https://github.com/gregoryedgerton/golden-grids/commit/e683a57a221d973b7cb39d95efb2d8f23c496ebb))

## [4.5.1](https://github.com/gregoryedgerton/golden-grids/compare/v4.5.0...v4.5.1) (2026-08-18)


### Bug Fixes

* guard the iOS Spiral stage against a zero-sized proposal ([#29](https://github.com/gregoryedgerton/golden-grids/issues/29)) ([ecf42f4](https://github.com/gregoryedgerton/golden-grids/commit/ecf42f4784b6eb08a5bec149a7b64f9d016f2d75))

# [4.5.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.4.0...v4.5.0) (2026-08-18)


### Features

* spiral camera across all stacks ([#26](https://github.com/gregoryedgerton/golden-grids/issues/26)) ([e4ab4a5](https://github.com/gregoryedgerton/golden-grids/commit/e4ab4a5cde265ea1614812154aeccbf0e076549d)), closes [23/#24](https://github.com/gregoryedgerton/golden-grids/issues/24)

# [4.4.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.3.0...v4.4.0) (2026-08-18)


### Features

* solve for which way the dial trails ([#24](https://github.com/gregoryedgerton/golden-grids/issues/24)) ([2722ecd](https://github.com/gregoryedgerton/golden-grids/commit/2722ecdcd7de64dfc19c810181ef4e2e561bf13b))

# [4.3.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.2.1...v4.3.0) (2026-08-17)


### Features

* anchor option on toCssTransform — pin the dial anywhere ([#23](https://github.com/gregoryedgerton/golden-grids/issues/23)) ([be8a977](https://github.com/gregoryedgerton/golden-grids/commit/be8a977267654926c0e18262850f17df4d9e4274))

## [4.2.1](https://github.com/gregoryedgerton/golden-grids/compare/v4.2.0...v4.2.1) (2026-08-17)


### Bug Fixes

* externalize react/jsx-runtime in the web bundle ([#22](https://github.com/gregoryedgerton/golden-grids/issues/22)) ([70a3876](https://github.com/gregoryedgerton/golden-grids/commit/70a3876f5e528a06128b4e7e82f1d7798804908d))

# [4.2.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.1.0...v4.2.0) (2026-08-17)


### Features

* spiral camera — dial through a layout by depth ([#21](https://github.com/gregoryedgerton/golden-grids/issues/21)) ([9037db3](https://github.com/gregoryedgerton/golden-grids/commit/9037db34e0f4f86f6adf32fa46c44ff24e8a00c3))

# [4.1.0](https://github.com/gregoryedgerton/golden-grids/compare/v4.0.0...v4.1.0) (2026-06-21)


### Features

* **android:** Jetpack Compose port — Kotlin core + renderer + example ([#16](https://github.com/gregoryedgerton/golden-grids/issues/16)) ([77271b0](https://github.com/gregoryedgerton/golden-grids/commit/77271b01e1510eb84284f26fd97751f8ccf96456))

# [4.0.0](https://github.com/gregoryedgerton/golden-grids/compare/v3.4.0...v4.0.0) (2026-06-19)


* feat(ios)!: native iOS (SwiftUI) support — cross-platform Phase 2 ([#6](https://github.com/gregoryedgerton/golden-grids/issues/6)) ([b0c7788](https://github.com/gregoryedgerton/golden-grids/commit/b0c77883291585514791463f9ac5d73243b3b8fe))


### BREAKING CHANGES

* golden-grids is now a cross-platform library, released as 4.0.0 to mark first-class native iOS (SwiftUI) support. No source changes are required for existing web or React Native consumers — the npm package's public API and dist output are unchanged; the major is a milestone, not a migration.

# [3.4.0](https://github.com/gregoryedgerton/golden-grids/compare/v3.3.0...v3.4.0) (2026-06-19)


### Features

* React Native renderer via ./native subpath (cross-platform Phase 0+1) ([#5](https://github.com/gregoryedgerton/golden-grids/issues/5)) ([9461058](https://github.com/gregoryedgerton/golden-grids/commit/9461058a34747409ae8ac1c7dc4657591753a52f))

# [3.3.0](https://github.com/gregoryedgerton/golden-grids/compare/v3.2.0...v3.3.0) (2026-03-01)


### Features

* placeholder child moves to last position in priority order ([d658a82](https://github.com/gregoryedgerton/golden-grids/commit/d658a82f10ff865c585f71341496c10358b7bd9a))

# [3.2.0](https://github.com/gregoryedgerton/golden-grids/compare/v3.1.0...v3.2.0) (2026-03-01)


### Features

* children map largest-to-smallest (priority order) ([b84d882](https://github.com/gregoryedgerton/golden-grids/commit/b84d8822fa7bc03c773c9e296aa632b2e1ad0d88))

# [3.1.0](https://github.com/gregoryedgerton/golden-grids/compare/v3.0.0...v3.1.0) (2026-03-01)


### Features

* **demo:** adaptive floating panel with viewport-fit grid preview ([9e7703e](https://github.com/gregoryedgerton/golden-grids/commit/9e7703effe2e97c71637cb8ded043e592292429c))
* **demo:** panel closed by default, outline on, body bottom padding ([6eeccaa](https://github.com/gregoryedgerton/golden-grids/commit/6eeccaacd0e1144d390eeef2b062905f39890c67))

# [3.0.0](https://github.com/gregoryedgerton/golden-grids/compare/v2.0.0...v3.0.0) (2026-02-28)


* feat!: positional child mapping — first GoldenBox fills placeholder slot ([d0aa315](https://github.com/gregoryedgerton/golden-grids/commit/d0aa315e87e9af9d529a3ac7b48cd2463c7712f8))


### Reverts

* remove JSON config tests — pattern adds no library value ([ea1da18](https://github.com/gregoryedgerton/golden-grids/commit/ea1da184a42e05cafaaa59c5ae277431b381388f))


### BREAKING CHANGES

* The placeholder prop on GoldenBox is removed. When from > 1,
the first GoldenBox child automatically fills the skipped-range area. All
subsequent children map to visible slots in order. No magic attribute needed.

Also moves the export CTA to the end of the mad-lib paragraph and fixes
a typo in the placeholder description (proprotions → proportions).

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>

# [2.0.0](https://github.com/gregoryedgerton/golden-grids/compare/v1.2.0...v2.0.0) (2026-02-28)


* feat!: remove demo utilities from library exports ([fcbc962](https://github.com/gregoryedgerton/golden-grids/commit/fcbc96229bb2e01e356d79525ce9a3c065b6246a))


### BREAKING CHANGES

* GridProvider, useGrid, InputControlType, generateGridHTML,
FIB_STOPS, and getGridRange are no longer exported. GoldenGrid is now purely
prop-driven with hardcoded defaults. generateGoldenGridLayout, Square, GridLayout,
and PlacementValue remain exported for non-React use cases (Canvas, SSR, custom renderers).

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>

# [1.2.0](https://github.com/gregoryedgerton/golden-grids/compare/v1.1.0...v1.2.0) (2026-02-28)


### Features

* **demo:** 4-way label mode cycle for grid boxes ([cb6232a](https://github.com/gregoryedgerton/golden-grids/commit/cb6232ae0f103d485721006d832bb9038dabdb25))

# [1.1.0](https://github.com/gregoryedgerton/golden-grids/compare/v1.0.0...v1.1.0) (2026-02-26)


### Features

* **demo:** toggle roman numerals in export output ([390619c](https://github.com/gregoryedgerton/golden-grids/commit/390619cbdf2be70ddc61eb10f8227613f1c1b8a7))

# 1.0.0 (2026-02-26)


### Bug Fixes

* corect spiral layout ([876db4e](https://github.com/gregoryedgerton/golden-grids/commit/876db4e0c2e050ffb7179b7fb776aa3300a73ea2))
* correct placement when squares are skipped (placeholder alignment) ([9972cb9](https://github.com/gregoryedgerton/golden-grids/commit/9972cb98ddeb454fbb3ddcc45c472f49d81a48cf))
* debug layout tightness ([cb042fa](https://github.com/gregoryedgerton/golden-grids/commit/cb042fa6e712a310194531f9baf59d915a37d6da))
* pin @vitejs/plugin-react to v4 for Vite 4 CJS config compatibility ([367389e](https://github.com/gregoryedgerton/golden-grids/commit/367389e71eb47adc0bafc492afa309355102e4f2))
* port spiral layout and rotation from reference implementation ([ccdbda4](https://github.com/gregoryedgerton/golden-grids/commit/ccdbda4ee3c10b63b50151bc663c01b90058e3f6))
* remove stale rotate references from example ([c1a5c3c](https://github.com/gregoryedgerton/golden-grids/commit/c1a5c3c73668cfb480e77029d8b7f6d7208081b0))
* rename squares to boxes in UI and include placeholder in count ([c852679](https://github.com/gregoryedgerton/golden-grids/commit/c8526799d811e30073a5b448af586515ca5a42e5))
* update CSS for mad-lib dial controls and absolute grid layout ([e0baf21](https://github.com/gregoryedgerton/golden-grids/commit/e0baf2103f43621bf53db0412208a19b795d0b88))
* use prepack instead of prepare to avoid building during npm ci ([208860d](https://github.com/gregoryedgerton/golden-grids/commit/208860d9a8d816706743711d745138e9cdfbc8a8)), closes [#pages](https://github.com/gregoryedgerton/golden-grids/issues/pages)


### Features

* add GitHub Pages deployment for example app ([1dd474e](https://github.com/gregoryedgerton/golden-grids/commit/1dd474e3c0d9ec4defc985597efe06d28aee2c93)), closes [#pages](https://github.com/gregoryedgerton/golden-grids/issues/pages)
* add inline color picker to mad-lib sentence ([6c80411](https://github.com/gregoryedgerton/golden-grids/commit/6c8041151af870a70850c055d561f4698a39b9d6))
* compound component API, BEM refactor, and outline support ([f24fde4](https://github.com/gregoryedgerton/golden-grids/commit/f24fde45273acba6318f8c9440cd796357ad257e))
* error msg invalid sequence ([9f5ae6e](https://github.com/gregoryedgerton/golden-grids/commit/9f5ae6e518d76286c9fadf5a3d5ef3d102ecb11b))
* export golden grid as static HTML/CSS ([ed31d50](https://github.com/gregoryedgerton/golden-grids/commit/ed31d5071a6623a2d95b4afbeca567d7ea780872))
* full sequence rendering with placeholders ([43a8694](https://github.com/gregoryedgerton/golden-grids/commit/43a8694f91362bb5704a22105a5bca931ccea5af))
* increase color contrast at high square counts ([e6cabd1](https://github.com/gregoryedgerton/golden-grids/commit/e6cabd186d1c946b97def296eb378ceff62def9b))
* layout odffset debug ([e700d4b](https://github.com/gregoryedgerton/golden-grids/commit/e700d4b8665260c9ce859f1e6f98f11db2389305))
* list skipped digits, restructure mad-lib, and update README ([4d5f3e3](https://github.com/gregoryedgerton/golden-grids/commit/4d5f3e37ef44c0a0509d5e5d27017d0c756352b5))
* nicer control panel ([4e6ce18](https://github.com/gregoryedgerton/golden-grids/commit/4e6ce18d852b4c03f166316ec922ff32b02276f7))
* original flat ([11148ff](https://github.com/gregoryedgerton/golden-grids/commit/11148ff3123b21349a1d32206a229016738f7d82))
* prepare library for NPM publication under @gifcommit/golden-grids ([b72f380](https://github.com/gregoryedgerton/golden-grids/commit/b72f38048115f76d0c6f45c8b0d474f2bad98a80))
* refactor mad-lib UI with ordinal inputs, direction labels, and cycling buttons ([f4e0f71](https://github.com/gregoryedgerton/golden-grids/commit/f4e0f7137af3e5f53a1a97909527a3a5b34c3ddf))
* replace mirror with clockwise/counter-clockwise spiral direction ([d430602](https://github.com/gregoryedgerton/golden-grids/commit/d4306027bd5bcc7257212e85273590c1b7795c8c))
* replace steppers with knurled dial controls, add color picker ([1472f21](https://github.com/gregoryedgerton/golden-grids/commit/1472f219f903aa0ee06ff1ca813d65dd52966dc1))
* restore color progression ([87693bf](https://github.com/gregoryedgerton/golden-grids/commit/87693bf120cff4baaf63a91ee3b0a9238ca1dff7))
* show mirror and rotation in example ui ([502b953](https://github.com/gregoryedgerton/golden-grids/commit/502b95308a9c3bb59c828a16e30cee9b11ffbc59))
* sort ordinal indices, use "through", and add placeholder callout ([29dad6b](https://github.com/gregoryedgerton/golden-grids/commit/29dad6b1753a09426fb1b9aafe86a4846b6a2903))
* step through valid Fibonacci numbers in example UI ([7cf0c1d](https://github.com/gregoryedgerton/golden-grids/commit/7cf0c1dee4dbd73e73e78cbbcbfa5eab92a0a238))
