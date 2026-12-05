# Grove

*Philosophy, one branch at a time.*

Grove is a philosophy reading site: short passages from the great texts with a plain-English note beside each one, guided reading paths, a map of ideas called The Tree, and full-text search over the text collection. It is the rebrand of the site formerly called Pages (thepage-pearl.vercel.app).

## Stack

Plain HTML, CSS and JavaScript. No framework and no build step. `index.html` routes by hash (`#library`, `#read/<id>`, `#tree`, and so on) and `app.js` is the router. Content lives in global data files such as `readings.js`, `reading-paths.js`, `tree-downward.js` and `tree-history.js`. The text collection is in `archive/`, with semantic search data in `semantic-v1/` and the passage ranker in `reranker-v1/`.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Curriculum

Open the curriculum from Paths or follow the learning roadmap in The Tree. See the [curriculum map](docs/CURRICULUM.md) for coverage and authoring details. Run the progression tests with `node --test tests/curriculum.test.cjs`.

## Design

The standard is in [`docs/DESIGN.md`](docs/DESIGN.md) (look and motion) and [`docs/BRAND.md`](docs/BRAND.md) (name, voice, colour, type, logo). Tokens are in `tokens.css`. Brand files (favicons, wordmark, Open Graph image) are in `brand/`.

## Known gap

The Sign in dialog explains that Grove currently saves progress in this browser. Once the account service is deployed at `/api/account`, set `data-accounts="enabled"` on the `<html>` element to enable the account forms and sync.
