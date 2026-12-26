GIFcommit00001

# Golden Grids

**One layout model, four platforms.** Golden Grids lays out Fibonacci-proportioned boxes on a golden spiral for **React, React Native, SwiftUI, and Jetpack Compose** — the same `from`/`to` range renders identically on all four, verified against one shared golden master. It ships a **spiral camera**: a dial that treats the layout as a space you zoom and rotate through rather than a page you scroll past. And there is a **[live generator](https://gregoryedgerton.github.io/golden-grids/)** — define a range, see it, export it.

*Or: How I Learned to Stop Worrying about Rows and Columns and Love the Golden Ratio.*

## What is it?

A layout library driven by the Fibonacci sequence. Give it a range and it returns proportionally sized boxes arranged on a golden spiral. It lays out boxes and nothing else — what you put in them is your business, but at least you won't be boring.

## Installation

```bash
npm install @gifcommit/golden-grids
```

or visit [![npm](https://img.shields.io/npm/v/@gifcommit/golden-grids)](https://www.npmjs.com/package/@gifcommit/golden-grids) for the latest published package

**Try it without installing:** [open the study template in StackBlitz](https://stackblitz.com/~/github.com/gregoryedgerton/golden-grids-study-template) — a three-band page consuming the published package, ready to edit. The [generator](https://gregoryedgerton.github.io/golden-grids/) shows what layouts look like; the sandbox lets you type into the API. If that link stalls, the [classic importer](https://stackblitz.com/github/gregoryedgerton/golden-grids-study-template) opens the same repo; both need third-party cookies allowed for stackblitz.com.

## Usage

```tsx
import { GoldenGrid, GoldenBox } from '@gifcommit/golden-grids'
// CSS is auto-injected — no separate import needed

// Transparent layout slots:
<GoldenGrid from={1} to={5} />

// With outline:
<GoldenGrid from={1} to={5} outline="2px solid #000000" />

// With HSL color progression:
<GoldenGrid from={1} to={5} color="#7f7ec7" />

// Map your content into grid slots — children map largest to smallest:
<GoldenGrid from={1} to={3}>
  <GoldenBox><h1>Largest box</h1></GoldenBox>
  <GoldenBox><p>Second box</p></GoldenBox>
  <GoldenBox><p>Smallest box</p></GoldenBox>
</GoldenGrid>

// When from > 1, the skipped range becomes a placeholder slot — declare it last:
<GoldenGrid from={3} to={5}>
  <GoldenBox><h1>Largest visible box</h1></GoldenBox>
  <GoldenBox><p>Second visible box</p></GoldenBox>
  <GoldenBox><p>Smallest visible box</p></GoldenBox>
  <GoldenBox><p>Skipped-range area</p></GoldenBox>
</GoldenGrid>
```

Children map in priority order — first child fills the largest box, last child fills the smallest. When `from > 1`, the final `<GoldenBox>` fills the skipped-range placeholder. Extra `<GoldenBox>` children beyond the slot count are silently ignored, so you can always declare the full set and let `from`/`to` control what renders.

## Spiral dial

`spiralCamera` turns a layout into a dialable view: give it a depth and it
returns the transform that fills the viewport with one square — the focus —
composed exactly as the spiral places its neighbours. Framework-free: bind it
to scroll, a slider, or a clock. Depth 0 focuses the last (largest) square;
each whole step moves one square deeper, toward the eye.

<p align="center">
  <img src="https://raw.githubusercontent.com/gregoryedgerton/golden-grids/main/docs/ios/spiral.gif" width="240" alt="The spiral dial — ninety-one squares, per-tile transforms, orientation-locked labels" />
</p>

Full API — per-tile transforms, the fade window, edge-culling, anchoring,
and solving which side the dial trails toward — is in
**[docs/spiral-dial.md](docs/spiral-dial.md)**.

Proven in production on [gregoryedgerton.com/projects](https://www.gregoryedgerton.com/projects/)
before being upstreamed.

## Cross-platform

The grid is computed from one shared, framework-agnostic model, so the same component renders four ways:

- **Web (React)** — `@gifcommit/golden-grids` (everything above)
- **React Native** — `@gifcommit/golden-grids/native`
- **No framework** — `@gifcommit/golden-grids/core`, the model and the camera with no renderer
- **Native iOS (SwiftUI)** — a Swift package, `import GoldenGrids`
- **Native Android (Jetpack Compose)** — `com.gifcommit:golden-grids-renderer` on Maven Central

### Web (React)

The package ships an interactive playground — the **Golden Grid Generator** — where you tune the grid through a mad-lib of dials and toggles (range, colour, outline, spiral direction, labels) and export the result. [Try it live.](https://gregoryedgerton.github.io/golden-grids/)

For the spiral camera on the web, the production dial at [gregoryedgerton.com/projects](https://www.gregoryedgerton.com/projects/) is the reference implementation; a standalone web example is planned. (The generator stays a flat-grid tool — its mad-lib chrome is built around the static composition, and a dial deserves a page of its own.)

<p align="center">
  <img src="https://raw.githubusercontent.com/gregoryedgerton/golden-grids/main/docs/web/golden-grids.gif" width="600" alt="The Golden Grid Generator — tuning range, colour, outline and labels live" />
</p>

### React Native

Same API, rendered with native `<View>`s — just import from the `/native` entry:

```tsx
import { GoldenGrid, GoldenBox } from '@gifcommit/golden-grids/native'

<GoldenGrid from={1} to={5} color="#7f7ec7" />
```

The spiral camera ships from the `/native` entry too, plus `toNativeTransform` — the frame as an RN `transform` array, because RN pivots about the view centre and offers no transform origin, so the web decomposition can't be reused directly:

```tsx
import { generateGoldenGridLayout, spiralCamera, toNativeTransform } from '@gifcommit/golden-grids/native'

const frame = spiralCamera(layout, depth, width, height)
// The stage View must BE the size passed as `stage` — RN pivots about the
// view's own centre, so a flex- or content-sized View would pivot somewhere
// else and the focus would miss its anchor.
<View
  style={{
    width: layout.width,
    height: layout.height,
    transform: toNativeTransform(frame, width, height, { width: layout.width, height: layout.height }),
  }}
/>
```

### No framework (`/core`)

The `/core` entry is the model and the spiral camera with no renderer attached. It imports nothing — not React, not the DOM — so it runs anywhere JavaScript does: a build script under Node, a static-site generator, a Vue or Svelte app, or a renderer of your own.

```ts
import { computeRenderModel } from '@gifcommit/golden-grids/core'

const model = computeRenderModel({ from: 1, to: 4 })
// {
//   kind: 'grid',                 // 'empty' | 'single' | 'grid'
//   aspectRatio: { w: 5, h: 3 },  // the grid's own proportions
//   slots: [                      // smallest box first, largest box last
//     { rect: { left: 0.6, top: 0, width: 0.2, height: 0.333… }, color: null, childIndex: 3 },
//     { rect: { left: 0.8, top: 0, width: 0.2, height: 0.333… }, color: null, childIndex: 2 },
//     { rect: { left: 0.6, top: 0.333…, width: 0.4, height: 0.666… }, color: null, childIndex: 1 },
//     { rect: { left: 0, top: 0, width: 0.6, height: 1 }, color: null, childIndex: 0 },
//   ],
//   placeholder: null,            // the skipped range, when from > 1
// }
```

`computeRenderModel` takes the same `from`, `to`, `color`, `clockwise` and `placement` as `<GoldenGrid>` and returns what `<GoldenGrid>` draws. It is the function every renderer here is built on, and the model the Swift and Kotlin ports are checked against.

- **`rect`** is a fraction of the grid, `0` to `1`. Multiply by 100 for a CSS percentage.
- **`childIndex`** is the box's place in priority order: `0` is the largest box, the one the first `<GoldenBox>` fills. `slots` itself runs the other way, smallest to largest.
- **`color`** is `null` without a `color` input. With one, a slot carries `{ kind: 'hsl', h, s, l }` (write it as `hsl(h, s%, l%)`) and the placeholder carries `{ kind: 'raw', value }`, your colour as you passed it.
- **`placeholder`** is the one box that stands in for the skipped range when `from > 1`, or `null`. In `<GoldenGrid>` the last child fills it.

Because it needs no browser, the layout can be worked out ahead of time — written into a stylesheet at build time, say, so a page is laid out before any script runs:

```ts
import { computeRenderModel } from '@gifcommit/golden-grids/core'

const pct = (n: number) => `${n * 100}%`
const { aspectRatio, slots } = computeRenderModel({ from: 1, to: 4 })

const css = [
  `.grid { position: relative; width: 100%; aspect-ratio: ${aspectRatio.w} / ${aspectRatio.h}; }`,
  `.grid > * { position: absolute; }`,
  ...slots.map(({ rect, childIndex }) =>
    `.grid > .box-${childIndex} { left: ${pct(rect.left)}; top: ${pct(rect.top)}; width: ${pct(rect.width)}; height: ${pct(rect.height)}; }`
  ),
].join('\n')
```

`/core` injects no CSS, so the positioning rules are yours to write, as above.

The entry also exports `generateGoldenGridLayout` and the whole [spiral camera](docs/spiral-dial.md), the same functions the main entry has, and these types: `RenderModel`, `RenderModelInput`, `RenderSlot`, `RenderPlaceholder`, `Rect`, `FillColor`, `PlacementValue`, `Square`, `GridLayout` and the camera's.

React is an optional peer dependency: a project that only uses `/core` installs nothing besides this package. The main entry and `/native` render with React and still need it. `/core` ships as an ES module and as CommonJS, so `import` and `require` both work under Node.

### iOS (SwiftUI)

Add the Swift package (Xcode → _File ▸ Add Package Dependencies…_, or in `Package.swift`):

```swift
.package(url: "https://github.com/gregoryedgerton/golden-grids", from: "4.0.0")
```

Then drop your views into the slots — the closure is keyed by child ordinal (`0` = the largest slot):

```swift
import GoldenGrids

GoldenGrid(from: 1, to: 5, color: "#7f7ec7") { ordinal in
    Image(photos[ordinal]).resizable().scaledToFill()
}
```

The camera is ported to Swift — `spiralCamera`, `spiralWindow`, `spiralEye`, the trail solves, and `toAffineTransform`, which hands back a `CGAffineTransform` for a top-left-origin stage (the analogue of `toCssTransform`). All of it is asserted against the same `spiral-camera.json` golden master as the web within 1e-9.

A runnable example app lives in [`Examples/iOS`](Examples/iOS) — five screens:
a swipeable featured carousel, a sky gallery, a stats dashboard, a line-less
editorial layout, and a **Spiral** depth dial (drag or slide to dial through
ninety-one squares). See [`Examples/iOS/README.md`](Examples/iOS/README.md)
to build and run it, with screenshots.

### Android (Jetpack Compose)

Add the dependency (from Maven Central, `mavenCentral()` in your repositories):

```kotlin
implementation("com.gifcommit:golden-grids-renderer:5.0.0")
```

That brings `com.gifcommit:golden-grids-core` with it; depend on the core alone if you want the render model without Compose. The version matches npm and SwiftPM — all four renderers assert against the same committed fixtures, so the same number draws the same spiral everywhere.

The same proportional model, rendered with Compose. The `GoldenGrid` composable takes the same props and fills each slot via a `slotContent` lambda keyed by child ordinal (`0` = the largest slot):

```kotlin
import com.gifcommit.goldengrids.GoldenGrid

GoldenGrid(from = 1, to = 5, color = "#7f7ec7", modifier = Modifier.fillMaxWidth()) { ordinal ->
    Image(painterResource(photos[ordinal]), contentDescription = null, contentScale = ContentScale.Crop)
}
```

The camera is ported to Kotlin too — the same functions, plus `toGraphicsLayerTransform`, a decomposition suited to `Modifier.graphicsLayer` with a `TransformOrigin(0f, 0f)` pivot — and asserted against the shared `spiral-camera.json` golden master within 1e-9.

A runnable example app lives in [`android/example`](android/example) — the
same five screens as the iOS example, rebuilt in Compose, including the
**Interactive Experiences** depth dial (91 squares, flick inertia, DUO/TRIO/QUAD
quick sets — full parity with the iOS screen). The renderer is verified
against the same `render-model.json` golden master as every other platform.
See [`android/README.md`](android/README.md) to build and run it, with
screenshots.

## Showcase

Layout studies rebuild specific, well-known pages with stacked golden grids — a
short vertical stack of small-range bands, each with one editorial job. Each
study is a standalone repo with a live deploy. A study says on every page that it is a study and not the real site, and describes what was built without judging it; what the library suits is assessed after all of them have been reviewed. Where a study needs a name for the service on its pages it uses a parody name (GIFbnb, GIFspn, GIFflix and so on), and says so on the page.
They start from the [study template](https://github.com/gregoryedgerton/golden-grids-study-template).

| Study | Live | Repo | What it rebuilds |
| --- | --- | --- | --- |
| 01 — Airbnb listing page, as GIFbnb | [live](https://gregoryedgerton.github.io/golden-grids-study-01-gifbnb/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-01-gifbnb) | One Airbnb listing page as ten stacked golden grids: gallery, facts, booking, description, amenities, dates, reviews, map, host and house rules, each with a largest square. The listing is fictional. |
| 02 — A collection on the spiral dial, as GIFify | [live](https://gregoryedgerton.github.io/golden-grids-study-02-gifify/) (pass one) | [repo](https://github.com/gregoryedgerton/golden-grids-study-02-gifify) | Sixteen record covers on one scroll-bound spiral, after the rows of album squares on a Spotify artist page. Each record is one square; scrolling moves through them. |
| 03 — Netflix, ranked rows and one film, as GIFflix | [live](https://gregoryedgerton.github.io/golden-grids-study-03-gifflix/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-03-gifflix) | Netflix's signed-out home and title pages with twelve public-domain Weimar films: the ranked ten in two grids where rank sets size, and one film opened scene by scene in three bands. |
| 04 — Wikipedia: Golden ratio, as GIFipedia | [live](https://gregoryedgerton.github.io/golden-grids-study-04-gifipedia/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-04-gifipedia) | A long text article as one page in six parts of squares, one fact each, with type fitted to the square and a contents strip that follows the reader. The text is adapted from Wikipedia under CC BY-SA 4.0. |
| 05 — No Milk Records, as GIFmilk Records | [live](https://gregoryedgerton.github.io/golden-grids-study-05-gifmilk/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-05-gifmilk) | A whole site, not a page: the author's own 2005–2007 DIY label, seventeen pages of news, bands, records, store and media rebuilt from its actual content, with the type raised to one set and every square filled. |
| 06 — The ESPN front page, as GIFspn | [live](https://gregoryedgerton.github.io/golden-grids-study-06-gifspn/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-06-gifspn) | A sports front page on a real morning of the 2026 MLB postseason: each story card one grid, a photograph in the largest square and a score in the smallest, with Commons photographs and a fictional network's modules between them. |
| 07 — The signed-in Coinbase app, as GIFbase | [live](https://gregoryedgerton.github.io/golden-grids-study-07-gifbase/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-07-gifbase) | Ten pages of a fictional exchange on real market data: the balance, each position and each statistic in a square, the chart in the largest. Built from the app's known structure without a capture. |
| 08 — X's signed-in home, as GIFx | [live](https://gregoryedgerton.github.io/golden-grids-study-08-gifx/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-08-gifx) | A timeline where every post is one grid in its own orientation, on the day the 2026 Nobel Prize in Chemistry trended worldwide: the network's own desks on the prize, from the Academy's press release, with figures drawn from the chemistry and no invented engagement. |
| 09 — Three pages of IRS.gov, as GIF;gov | [live](https://gregoryedgerton.github.io/golden-grids-study-09-gifgov/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-09-gifgov) | A government service's equal cards and equal headings — home, Make a payment, Online account for individuals — as grids with the first item in the hero and the rest set to fit; the IRS's own public-domain text, linked and dated, under a shell that says it is not a government website. |
| 10 — Taco Bell's food menu, as GIFbell | [live](https://gregoryedgerton.github.io/golden-grids-study-10-gifbell/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-10-gifbell) | Taco Bell's online food menu as one page: each category a grid, and an item's square opens in place into its customiser, with an order that totals and is never sent. The menu's facts are the site's; the photographs are customers'. |
| 11 — Seven pages of Northwestern Mutual, as GIFmutual | [live](https://gregoryedgerton.github.io/golden-grids-study-11-gifmutual/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-11-gifmutual) | Seven pages of a life insurer for a fictional one, with irregular grids: about half the bands start at `from` 2, 3 or 4, so the smaller squares collapse into one strip. Statistics as large type with their sources, paragraphs between grids, and calculators that answer back. |
| 12 — Hot 'n Now, in its old colours, as GIFn'now | [live](https://gregoryedgerton.github.io/golden-grids-study-12-gifnnow/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-12-gifnnow) | A current site's content in its legacy brand's style: the 1992 mark's navy, gold and red as flat blocks, band headings drawn as the old red roof, and the menu as the blue drive-thru board. A menu square opens into an order builder with a bag, and the locations are a map of Michigan that answers. |
| 13 — Airbnb, three pages, as GIFbnb | [live](https://gregoryedgerton.github.io/golden-grids-study-13-gifbnb/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-13-gifbnb) | Airbnb's home page, a search for Provincetown and a hotel listing: each row of cards one grid, the map and the photographs in the largest squares, and a card's type set from the size of its square. No cell is outlined; rounded corners and white space are the edges. Stays are invented; photographs are openly licensed and credited, and the map is drawn from OpenStreetMap. |
| 14 — Home Depot, four pages, as GIFdepot | [live](https://gregoryedgerton.github.io/golden-grids-study-14-gifdepot/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-14-gifdepot) | Home, outdoor power equipment, Halloween decorations and a product page: each row of product cards one grid, prices set with raised cents, department tiles outlined as the reference outlines them, and a card's type set from the size of its square. A working cart, search, filters and buy box. Products are invented; photographs are openly licensed and credited. |
| 15 — Nvidia, four pages, as GIFvidia | [live](https://gregoryedgerton.github.io/golden-grids-study-15-gifvidia/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-15-gifvidia) | Home, industries, the RTX Spark laptop marketplace and drivers: story cards, a hero that swaps, fourteen industries, a filtered and paged laptop list with counts that follow each other, and a driver finder whose selects wait on one another. Every story, laptop and driver is invented; photographs are openly licensed and credited. |
| 16 — Action Park, as GIFpark | [live](https://gregoryedgerton.github.io/golden-grids-study-16-gifpark/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-16-gifpark) | A park that closed in 1996, set out as a theme park's own site: a home page, a gallery of twenty-five rides filtered by area and a page of guest stories. A ride with a stand-in photograph is a picture card and the rest are flat tiles in the park's four colours, with heights, speeds and years as large type. Every feature is from Wikipedia; the notice and the disclosure say what a park's own site leaves out. |
| 17 — NPR, three pages, as GIF.org | [live](https://gregoryedgerton.github.io/golden-grids-study-17-giforg/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-17-giforg) | NPR's home page, its News page and one report: each group of stories one grid, text-only stories as flat tiles where a stand-in photograph would mislead, and the report's figures and the parties' positions lifted out of its text into grids. A day's real news, restated and never quoted; search, a read-aloud control and forms that send nothing. Photographs are openly licensed and credited. |
| 18 — IKEA, eight pages, as GIFea | [live](https://gregoryedgerton.github.io/golden-grids-study-18-gifea/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-18-gifea) | IKEA's home, products, department, category, product, collection and room pages and its style guide, holding a catalogue of forty-one real designs from Thonet's No. 14 of 1859 to Colombo's Boby of 1970. The hierarchy descends a band per level, a room photograph sits beside the pieces made for it, and lines of descent put the earliest design in the largest square. The year stands where the price would be; nothing is for sale. Photographs are openly licensed and credited. |
| 19 — TD Bank, four pages, as GIFbank | [live](https://gregoryedgerton.github.io/golden-grids-study-19-gifbank/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-19-gifbank) | TD Bank's home page and a simulated Online Banking session, entered from the header's corner through a notice that GIFbank is a parody (the study has no sign-in): the accounts as one grid, checking in the largest square; an account's balances above its activity; statements that open to a grid of their summary. One set of invented transactions in a fictional currency, Dollaz, drives every balance, statement and running total, so the arithmetic holds everywhere and a reader's transfer changes every page. Every payee is a GIF name and the account holder is GIFcommit. |
| 20 — LinkedIn, four pages, as GIFin | [live](https://gregoryedgerton.github.io/golden-grids-study-20-gifin/) | [repo](https://github.com/gregoryedgerton/golden-grids-study-20-gifin) | LinkedIn's signed-in feed, a profile, profile editing and the skill assessments, with twenty-five fruits and vegetables as members: a post is a grid of its picture, words, author and counts, a profile's top card and skills are grids, and googly eyes on every avatar take the mood of what each member writes. The voice is cheeky and every fact is checked; reactions, comments, polls, edits and timed tests answer back, all kept in the browser. |

The studies name the sites they rebuild and are unaffiliated with them.
Nothing from a reference site is reproduced, and each study states where its
imagery comes from. Built one? Open a PR adding a row.

## Configuration

| Prop        | Type                                     | Description                                                                                                                                                         |
| ----------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `from`      | `number`                                 | Index position (1–78) in the Fibonacci Sequence. The library sorts your range smallest to largest automatically.                                                    |
| `to`        | `number`                                 | Another index position (1–78). Together with `from` this defines your slice of the sequence.                                                                        |
| `color`     | `string` (hex)                           | Optional base color for the HSL progression. When omitted, boxes are transparent layout slots.                                                                      |
| `outline`   | `string` (CSS border)                    | Optional border applied to all box edges — e.g. `"2px solid #000000"`. Shared edges draw a single line (no doubling).                                               |
| `placement` | `"right" \| "bottom" \| "left" \| "top"` | Starting direction of the spiral. Defaults to `"right"`.                                                                                                            |
| `clockwise` | `boolean`                                | Spiral direction — `true` for clockwise, `false` for counter-clockwise. Defaults to `true`.                                                                         |
| `children`  | `GoldenBox` elements                     | Optional slot content. Children map largest-to-smallest — first child fills the largest box. When `from > 1`, the last `<GoldenBox>` fills the skipped-range placeholder. |

## How it works

Based on your `from` and `to` index positions, the library calculates the corresponding slice of the Fibonacci Sequence (`1`, `1`, `2`, `3`, `5`, `8`, `13`, `21`, `34`, `55`, ...) and creates a responsive grid based on the golden ratio. Each number in your selected range becomes a proportionally sized square box in the grid.

A `1, 1` grid gives you two equal squares (side by side or stacked depending on your `placement` value), while a `1, 3` grid produces 4 boxes where each gets progressively larger (`1`, `1`, `2`, `3`). The Fibonacci values are used as relative ratios for each box.

### Skipping digits

Golden Grids lets you skip numbers in the sequence and that can add just the [right amount of flair](https://www.youtube.com/watch?v=F7SNEdjftno) to your grid. When your range doesn't start at the 1st digit, the preceding space is still accounted for — not as a perfect 1:1 square, but as a single irregular box that proportionally represents all the sequenced values that were skipped. This keeps the grid golden.

### Placement and spiral direction

The `placement` prop determines which side the spiral builds out from (`"right"`, `"bottom"`, `"left"`, or `"top"`) and `clockwise` controls the spiral direction. Using these values you can create landscape and portrait grids. Think of how we declare `padding` or `margin` — we list values top, right, bottom, left. Golden Grids uses this same approach to place boxes which create our spiral. By default the first grid item is placed to the `"right"`, then the next box goes to the `"bottom"`, then `"left"`, then `"top"`, and repeat. With `placement` you shift that starting direction and `clockwise` reverses the flow.

### Responsiveness

Golden Grids fill 100% of their container width and maintain proportions at any size. Overflow is not clipped — that's the consumer's responsibility.

The library deliberately does not enforce responsive breakpoints or automatically adjust the grid range as the viewport narrows. Deciding which boxes to show at which breakpoint is a content and product decision, not a layout math decision — the library has no way of knowing which of your boxes matters most on a small screen.

`GoldenGrid` is a prop-driven component. Own your state, pass `from` and `to`, and drive changes however fits your stack:

```tsx
// Static — derive from viewport at render time
const isMobile = window.matchMedia("(max-width: 768px)").matches;
<GoldenGrid from={1} to={isMobile ? 3 : 5} color="#7f7ec7" />;

// Reactive — update state on breakpoint change
const [to, setTo] = useState(5);
useEffect(() => {
  const mq = window.matchMedia("(max-width: 768px)");
  const handler = (e: MediaQueryListEvent) => setTo(e.matches ? 3 : 5);
  mq.addEventListener("change", handler);
  return () => mq.removeEventListener("change", handler);
}, []);
<GoldenGrid from={1} to={to} color="#7f7ec7" />;
```

## How big can I go?

On the web, the maximum is the 78th Fibonacci number: `8,944,394,323,791,464`. That's the largest value that fits within JavaScript's `Number.MAX_SAFE_INTEGER` (`9,007,199,254,740,991`). Beyond this threshold, integer arithmetic loses precision and the sequence values can't be trusted. The library generates all 78 valid stops automatically, giving you index positions 0 through 78 to work with.

The native ports carry further — Swift `Int` and Kotlin `Long` are true 64-bit integers — but the LAYOUT walls before the values do: a 92-square layout's bounding box is F(93) ≈ 1.22 × 10¹⁹, past `Int64.max`, so **91 squares is the native ceiling** (the iOS example's spiral dial ships at exactly that). Dialing past it — a true 100 — needs a float-coordinate layout, tracked in [#31](https://github.com/gregoryedgerton/golden-grids/issues/31).

To be honest it's less about the absolute number and more about controlling the range. After all, a similar range at the start and end of the sequence renders comparably — `8/16` is still `1/2`, same relative proportions. Shorter ranges are easier on the eyes and more practical to use. You can still reach for `5,702,887`, but pair it with the 32nd digit `2,178,309` for a lovely 4-box golden grid dawg.
