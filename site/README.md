# Website

The interactive version of the README, at <https://giswlh.github.io/DataScience-master/>. It is built from
`docs/` and `assets/src/`, so editing a chapter updates the README's chapter page, the site and its search index.

```bash
pip install markdown-it-py
python site/build.py        # writes site/dist
open site/dist/index.html   # no server needed
```

`.github/workflows/pages.yml` builds the site on every pull request and publishes it when `main` changes.

| File | What it does |
| --- | --- |
| `build.py` | Renders the chapters, collects the search index, draws the layer textures and the tower |
| `terrain.js` | The five clickable landscapes (WebGL 2, no libraries). The surfaces mirror `assets/src/terrain.py` |
| `labs.js` | The matrix, kernel and attention labs |
| `index.js`, `shared.js` | Search, chapter layers, the observatory and reading progress |
| `fonts.py` | Subsets the two display fonts. Rerun it when a heading uses a new character |

Reading progress is stored in the visitor's browser (`localStorage`) and is never sent anywhere. The word map and
the attention scores are illustrative; the flower data, the classifier and the descent paths are computed.

The fonts are Geologica and Noto Serif SC, both under the SIL Open Font License (see `fonts/`).
