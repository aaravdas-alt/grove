# Grove: design and motion standard

This is the standard for how Grove looks and moves. It replaces the earlier `ANTI-SLOP.md` rules from the brand kit, which kept motion under 300ms and banned glass and glows. Those rules made the site flat. The look below comes from the original concept and is now the reference.

Implementation lives in `styles.css` (system, Home, Library, reading views), `tree-downward.css` (The Tree), `study-tools.css` (dialogs, notebook) and `tokens.css` (colour, type, radii). Use those tokens and curves; don't invent one-off values.

The short version: **rich surfaces, plain words.** Light, depth and motion carry the charm. The copy stays specific and unadorned (§8).

## 1. Pages

Home, the Library and The Tree are separate pages, each with its own light and layout. Everything else hangs off them.

| Route | Page | Character |
| --- | --- | --- |
| `#home` (and the bare URL) | Home | Arched portrait, the famous line, the reading demo, the paths rail, counts, the dark Tree panel, questions, closer |
| `#library` | The Library | Huge title, large glass search, chips, index rows, arched path grid, the text collection with its large count |
| `#tree` | The Tree | Dotted stage, orbiting rings, breathing root, six branches whose ideas grow out of them, a glass detail sheet |
| `#read/…`, `#path/…`, `#questions…`, `#saved`, `#notebook` | Reading views | Paper cards on marble, the ink notes card, glass outline |

Layouts are airy: section spacing is `--section` (96–180px), cards have generous padding (24–60px), and headings are large and light.

## 2. Ambient light

Every page sits on marble lit by two soft pools of colour (`body::before` in `styles.css`):

- One pool follows the pointer. It **eases** toward it (about 6% of the distance each frame), never snapping. See `ambientLight()` in `app.js`.
- A second, larger pool answers from the opposite corner.
- Each page has its own tint, set by `body[data-view]`, and the colours cross-fade over 1.2s when you change pages (the colours are registered with `@property` so they can transition):
  - Home: patina and soft patina
  - Library: warm gold and patina
  - The Tree: slate and cinnabar
  - Questions, Notebook, Saved: aubergine and patina
  - Reading views: a faint patina and gold
- Touch screens and reduced motion keep the light still.

## 3. Surfaces

| Surface | Recipe | Use it for |
| --- | --- | --- |
| **Glass** (`.glass`) | `--glass-bg` (paper at 76%), `backdrop-filter: blur(22px) saturate(1.7)`, a light top edge and a soft drop shadow | Things that float over the page: the nav, the Library search, the Tree sheet, dialogs, the path outline, small cards on images ("Start here", the lessons panel on path art), branch pills |
| **Paper card** | `--paper`, 1px `--line` border, `--r-lg` radius, `--card-shadow` | Passages, lessons, reflections, notebook entries, the question scenario |
| **Ink card** | `#0E0F12` with a blurred patina glow in the top-right corner | The notes beside a passage (reader and Home demo) |
| **Dark panel** | Ink, `--r-xl` radius, patina radial glow | The Tree panel on Home |
| **Arch** | `--r-arch` | The hero portrait and path art |

Inner radius = outer radius − padding when a rounded element sits inside another.

**Never nest glass in glass.** A backdrop blur inside another blurred element can't see the page, so whatever is behind shows through sharp and the text becomes hard to read. Anything that opens out of a glass surface (the search suggestions under the Library search, for example) is a solid paper surface with a `--line` border and a soft shadow.

## 4. Motion

Motion should feel slow, soft and physical: things settle into place rather than appear.

### Curves
| Token | Value | Use |
| --- | --- | --- |
| `--out` | `cubic-bezier(.16, 1, .3, 1)` | Arrivals, reveals, fades, underlines: anything settling |
| `--spring` | `cubic-bezier(.34, 1.56, .64, 1)` | Things the hand moves: hovers that lift or scale, pills that slide, toggles that rotate, branches |

### Durations
| Kind | Duration |
| --- | --- |
| Press | .1s scale to .96 |
| Hover lift, scale, colour | .3–.6s |
| Sliding pills (nav, switches), toggles | .6s spring |
| Card swaps (passage and note) | .6–.8s, with a 10px blur and 24px drop on the way out |
| Page arrival (`.rise`) | 1s: up 26px, out of an 8px blur, staggered with `--d` |
| Hero arch reveal | 1.6s clip-path upward, with the photo easing from 1.25 to 1.03 scale over 2.8s |
| Tree growth | Branches 1.1s spring from the root; ideas 1s spring from their branch, 70ms apart |
| Sheets and dialogs | In: .7–.8s, out of an 8px blur (the Tree sheet springs). Out: .4–.6s on `--out`, back into the blur |
| Disclosures (`details`) | .5s height and fade, both ways |
| Search suggestions | In .3s rising 10px; out .3s lifting 6px |
| Ambient colour change | 1.2s |

### Recipes in use
- **Page arrival:** headings, ledes and actions carry `.rise` with a `--d` delay (0, 120–200, 280–320ms).
- **Nav:** the glass pill drops in on load. A single ink pill slides under the current page.
- **Buttons:** ordinary actions keep their position and change fill or border on hover. The nav, interactive artwork, and Tree retain their own motion.
- **Links:** real text underlines (`text-decoration`, offset .32em), so they follow wrapped lines. Every link, `.lk` included, keeps a faint line at rest that darkens on hover; a link never looks like plain text. Never draw underlines with positioned pseudo-elements: they drift off wrapped or short links.
- **Page changes:** a View Transition cross-fades every route change (out .35s, in .6s, with a 6px blur). Stepping forward or back through lessons, Tree steps or questions slides 48px in the direction of travel (`navigate()` in `app.js`). The nav keeps its own transition name, so it never fades. Hashes that are spots on the same page (`#library`, `#paths` and `#library?texts=1`; `#home`) never cross-fade: they scroll smoothly, keep what's already drawn, and hold the nav highlight until the scroll ends (`pageOf()` in `app.js`).
- **Index rows:** on hover, the row moves onto paper and indents, the title turns patina, and the reading's engraving swings in at an angle through a clip-path.
- **Path cards:** tilt toward the pointer (up to 14° by 10°), catch a soft light where the pointer is, zoom the art, and lift a glass panel of the first three lessons. In the grid they also rise 10px.
- **Question rows:** fill with ink from the left; the round button turns patina and rotates.
- **Bookmarks:** fill patina with a short spring pop.
- **Scroll-linked** (Chrome and Edge, with a static fallback): the famous line lights word by word, counts roll up, the Tree panel draws itself, the footer wordmark rises.
- **The Tree:** the root breathes on a 6s cycle; two dashed rings orbit (50s and 80s); linked ideas pulse a patina ring; opening an idea slides the map aside and scales it to .82.

### Leaving
Things leave as smoothly as they arrive. Nothing that animated in may vanish in one frame.

- Exits are a little quicker than entrances (about two thirds) and always use `--out`. Never close with `--spring`: its overshoot reads as a jolt on the way out.
- Dialogs fade and sink back into a blur, and their scrim fades with them, however they close (button, Escape, backdrop). This is pure CSS: transitions with `@starting-style` and `overlay`/`display` `allow-discrete`, inside `@supports (overlay: auto)` so other browsers close instantly instead of dropping the dialog into the page mid-fade. Don't call `close()` on a timer to fake it.
- Things toggled with `hidden` (the search suggestions) animate out with a `display` transition and `allow-discrete`.
- `details` slide open and closed through `::details-content` and `interpolate-size: allow-keywords`.
- When the Tree sheet closes, the map settles back on `--out`; only opening keeps the spring.

### Guardrails
- Hover effects live inside `@media (hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion` turns animations and transitions off; content is shown in its final state.
- Animate `transform`, `opacity`, `filter` and `clip-path`. The exception is the width of sliding pills, which is a single small element.
- Don't animate things the keyboard moves through, and don't restart entrances on every re-render of long lists (only the first few rows stagger).

## 5. Reading pages

Every reading page follows the same order, so the eye always knows where it is:

1. **Hero:** the back link, a row of small pills (topic, time, count), a large title, the byline, one paragraph of context, and actions. The reading's engraving (or the path's art) sits in an arch on the right.
2. **The question:** a glass band with a small patina label and the guiding question in large serif.
3. **The text:** numbered passage cards ("1 of 3"). On wide screens the ink notes card follows the passage in the middle of the window, so it is never empty.
4. **Go deeper:** the study tools and assistant, grouped after the text, never between passages.
5. **The end:** a closing section with the journal, the next reading and the full work, side by side.

A thin patina progress line runs across the top of the window on reading pages.

**Type scale on these pages.** Use only these: a 13px patina label, 14–15px muted guidance, 17–18px body, serif 22–30px for questions and card titles, serif passages, and the hero title. A prompt is always a card with a label, the question in serif, guidance, then the field. Don't stack plain paragraphs of three different sizes.

## 6. Layout and components

- **Nav:** a floating glass pill at the top on desktop; a floating glass tab bar at the bottom on phones (760px and below), with the wordmark and settings at the top of the page.
- **Section heads:** a large light heading, actions on the right. Add a muted lede only when the heading alone doesn't say what the page or section is for (§9).
- **Segmented controls** (`.seg`): a compact rounded track with a paper (or ink) thumb that moves between options. The thumb is placed by `slidePill()` in `app.js`, which measures from the thumb's own container, so options can sit inside wrappers such as radio labels.
- **Chips:** compact rounded rectangles; pressed chips fill with ink.
- **Primary button:** solid patina with an 8px corner radius, no shadow. One primary action per view.

### Pressable things look pressable

`controls.css` is the final control layer: 8px corners, 44–46px targets, restrained borders, native select menus, short color transitions, and keyboard focus rings. The landing artwork, glass navigation and Tree geometry are not part of this layer.

Nothing you can press may look like a line of body text. Use one of these:

| Control | Look | Where |
| --- | --- | --- |
| Button | `.btn` (patina) or `.btn-ghost` / `.secondary-button` (simple outline) | Actions |
| Small text action | `.text-button`: a simple outlined action | Undo, Try again, Sign in |
| Back link | `.back-link`: quiet text action with a left arrow and a tinted hover state | Top of reading, path, question and passage pages |
| Disclosure toggle | Quiet text action with a chevron after the label that flips when open | Refine search, more matching passages, sample answers, worked solutions |
| Row toggle | Full-width row with a round chevron button on the right; the row tints on hover | Study tools, reflection history, the Tree check, Ask about this passage |
| Link | Faint underline at rest (above) | Navigation to another page |
| Card or list row | The whole card is the target, with its own hover (lift, tilt, fill) | Path cards, question rows, history movements |

- **Action rows:** buttons that sit together go in a flex row with a 12px gap (`.dialog-actions` in dialogs). Never let a link and a button touch.
- **Dropdowns:** native selects retain the OS appearance of the menu and arrow. Closed controls use an 8px radius, a clear border, at least 44px height, and 16px text.
- **Filter panels:** Refine search is a text disclosure that opens into a compact bordered paper panel holding labelled dropdowns and Apply filters, all the same height.
- **Search bar:** a round clear button (×) sits at the right of the field and shows only while the field has text (`:placeholder-shown`). Suggestions open below the whole bar, edge to edge with it, in serif with a small search icon per row.
- **Stats:** large light serif numbers counted from the data, each with a short label.
- **The Tree** switches from the map to an accordion below 1020px, and its sheet becomes a bottom sheet on phones. The map has six branches, three a side (`sides` in `tree-downward.js`): Existence, Freedom and Ethics on the left; Knowledge, Society, and Mind and the good life on the right. Each side's ideas stack in one column on the outer edge, each branch sits level with the middle of its ideas, and the middle branch on each side stands further out to clear the root. The stage height comes from the longest side, so adding ideas never needs new coordinates.

## 7. Images

- Every image has a set size or `aspect-ratio`, so nothing shifts as it loads.
- Path art and the portrait use the arch.
- Row previews use `brand/engravings-small.jpg`, loaded on the first hover over the list.
- Use the original files in the repo, not screenshots.

## 8. Accessibility

- Text contrast meets WCAG AA in light and dark (mute on marble is 4.7:1).
- Tap targets are at least 44px.
- Every route has one `h1`, and route changes move focus to it.
- Glass always sits over enough blur and tint to keep text readable; don't put glass text over busy photos without the panel.

## 9. Writing

Rich surfaces, plain words. These stay banned in the UI:

- Numbered section labels ("01 —") and small upper-case eyebrows above headings
- An italic or coloured word inside a heading
- Arrows in button labels (one arrow is fine on a link that leaves the site)
- Interpuncts (·) as separators in UI text; use commas
- A scrolling ticker of names
- Made-up numbers; every count comes from the data
- Fragment headlines ("Three passages. Plain words beside each.")
- Subtext that repeats what the title or the page already makes obvious (no "Search every book…" under The Library, no "The passages you bookmarked…" under Saved readings, no "Open a branch to…" instructions)
- Wordplay on quotes ("The unexamined life awaits examination.")
- These words: *this matters, dependable, quietly, genuinely, steady, practical, thoughtful, meaningful, well beyond, clearer, builds trust, modest, reflects, broader, polished, crowded, manageable, signals, at its core, often called, the result is, looking ahead, seamless, elevate, unlock, unleash, delve, tapestry, journey, dive in, curated, crafted, effortless, empower, additionally*, and *explore* or *discover* as a button or heading

Reading content in the data files is not UI copy; leave it as written.
