# Grove: brand guide

Tagline: *Philosophy, one branch at a time.*

Grove is the philosophy reading site formerly called Pages. It has short readings from the great texts with a plain-English note beside each passage, guided reading paths, a map of ideas called The Tree, and full-text search over the text collection.

Read this with [`DESIGN.md`](DESIGN.md), which sets the visual and motion standard. This guide covers who Grove is and how it speaks. `DESIGN.md` covers how it looks and moves.

## 1. The story

Plato taught in a grove of olive trees outside Athens, the grove of Academus. The word *academy* comes from that place. A grove is also many trees growing from shared ground, which is how the site works: one question at the root ("How should we understand and live in the world?"), six branches, a set of ideas on each, and every reading a way in.

**What a reader gets:** a passage they can finish in a few minutes, a note that explains it in plain English, and a next reading.

**Audience:** everyone. No background assumed. A fourteen-year-old and a retiree should both feel the site was made for them.

## 2. Personality

| Grove is | Grove is not |
| --- | --- |
| Curious: it asks questions before it gives answers | A lecture |
| Plain-spoken: short words, full sentences | Academic, jargon-heavy or clipped |
| Alive: light, depth and motion that answer the reader | Flat, static or clinical |
| Calm: no timers, streaks or badges | Gamified or loud |
| Fair: each side of an argument gets the same care | Preachy or partisan |

The visual side is rich: ambient light, glass, arched images, slow and springy motion. The writing stays plain. That contrast is the brand.

## 3. Voice and tone

The voice is **Socratic and plain**. It asks real questions about the reading. It does not perform.

### Rules
1. Plain words first. If a term of art is needed, gloss it right away ("*eudaimonia*, roughly *flourishing*").
2. Full sentences of 8 to 20 words. No runs of two- and three-word fragments.
3. Ask, don't assert, when inviting thought: "What would change your mind?" beats "Think about your beliefs."
4. Be specific: real thinkers, real titles, numbers counted from the data at runtime. Never a made-up stat.
5. No exclamation marks. No "Oops". No "Awesome". None of the words in `DESIGN.md` §9.
6. Sentence case everywhere: buttons, headings, labels.
7. Name thinkers in full the first time on a page (Simone de Beauvoir), short after (Beauvoir).
8. Present both sides of an argument with the same care.
9. No jokes, puns or invented taglines. The tagline is fixed. A light line in a 404 or empty state is written by a person, not generated; leave a `<!-- copy: light line here? -->` comment instead.

### Microcopy
| Moment | Write | Not |
| --- | --- | --- |
| Primary action | Read the passage, Start path, Open The Tree | Get started →, Explore, Dive in |
| Empty search | No readings match "stoic virtue". Try one word, or a thinker's name. | Nothing here yet. |
| Loading | Loading readings… (or a skeleton shaped like the content) | Gathering the branches… |
| Saved | Saved to your notebook. | Saved. Come back when you're ready to argue with it. |
| Removed | Removed "The Examined Life" from your saved readings. Undo | Item deleted. |
| 404 | This page doesn't exist. Go to the library. | This path wanders off into the trees. |
| Error | Couldn't load the text collection. Try again | Something went wrong! |
| Reflection prompt | Do you agree with Epictetus here? Why? | Share your thoughts |
| Empty notebook | Notes you write while reading appear here. | Every good argument starts with one note. |

### Words we use
- **Grove**: the product
- **The Library**: search and browse
- **Paths**: guided sequences of lessons
- **The Tree**: the map of ideas
- **Questions**: philosophical questions and reading comparisons
- **Notebook**: the reader's own notes and saved readings
- Also: **reading**, **passage**, **lesson**, **idea**, **branch**.

Avoid: *content*, *modules*, *courses*, *users*, *learners*. Say *readers*.

## 4. Logo

The logo is the word **Grove** in upright Cormorant Garamond Medium (500), outlined. There is no symbol. The app icon and favicon are a single upright Cormorant "G" in marble on a patina square.

| File | Use |
| --- | --- |
| `brand/grove-wordmark.svg` | Default, on marble or paper. Inlined in `index.html` as the `#grove-wordmark` symbol and drawn with `currentColor`, so it follows the theme |
| `brand/grove-wordmark-on-ink.svg` | On ink or photos |
| `brand/favicon.*`, `brand/grove-*.png`, `brand/apple-touch-icon.png` | Favicons and touch icons |
| `brand/grove-og-1200x630.png` | Link previews |

**Where it appears:** the floating nav (80px wide) and the footer, where it runs the full width of the page and rises into place as it scrolls in.
**Clear space:** the height of the "o" on every side. **Minimum size:** 72px wide.
**Don't:** italicise it, colour part of it, stretch it, add a symbol, or retype "Grove" in live text as the logo.

## 5. Colour

Ink on marble, with one living accent.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--marble` | #F3F2EE | #0E0F12 | Page ground |
| `--paper` | #FBFBF8 | #17191C | Cards and raised surfaces |
| `--ink` | #0E0F12 | #F3F2EE | Text, the notes card, the Tree panel |
| `--mute` | #6B6C70 | #9C9DA2 | Secondary text |
| `--patina` | #2F5A4C | #A9C9B8 | The accent: primary buttons, active states, search highlights |
| `--patina-soft` | #A9C9B8 | | Accent on ink |

**Branch colours** belong to The Tree and anything tagged to a branch: Cinnabar #B5532F (Existence), Slate #3E5C76 (Knowledge), Gold leaf #A88228 (Ethics), Aubergine #6B4E71 (Society), Verdigris #2C6E6F (Freedom), Olive #6F7A35 (Mind and the good life). They also tint the ambient light on Tree pages.

Patina is the only accent colour in text and controls. It is never used to colour a word inside a heading.

## 6. Type

| Role | Face | Setting |
| --- | --- | --- |
| Page titles | Cormorant Garamond Light 300, upright | `--t-hero` (64–132px), line-height .84–.9, tracking −.04 to −.045em |
| Section headings | Cormorant Garamond 300 | `--t-h2` (40–72px), line-height .95 |
| Titles, passages, quotes | Cormorant Garamond 400–500 | Passages 26–38px, line-height 1.2–1.3 |
| Interface and body | Geist 400–500 | 15–18px, line-height 1.6, `text-wrap: pretty` |
| Small labels | Geist 500, sentence case | 12–14px |
| Citations only | Geist Mono 400 | "Apology 38a" |
| Counts | Serif 300, `tabular-nums` | Large numbers in stats and the collection count |

Headings are upright, one weight, one colour. No italic or coloured word in a heading. No upper-case tracked labels. No eyebrows above headings. Italic serif is for book titles (`<cite>`) and foreign terms in body text.

## 7. Imagery

- **The arch** (a semicircle over a rectangle, `--r-arch`) frames the hero portrait and every path image.
- **Duotone portrait:** the philosopher photo in greyscale, multiplied onto patina, revealed upward out of the arch on arrival.
- **Engravings:** line-engraved illustrations in a single tint: the three plates in `engravings.jpg` (temple, olive, columns) and the path art in `path-art/`. Keep the engraved style for any new art.
- **The Tree drawing:** curved branches with round nodes, on a dotted stage or a dark panel.

How these move, and where glass, light and cards are used, is in `DESIGN.md`.
