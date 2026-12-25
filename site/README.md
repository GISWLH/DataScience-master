# Website and artwork

The interactive version of the README, at <https://giswlh.github.io/DataScience-master/>. It is built from
`docs/`, so editing a chapter updates the README's chapter page, the site and its search index.

```bash
pip install markdown-it-py
python site/build.py        # writes site/dist
open site/dist/index.html   # no server needed
```

`.github/workflows/pages.yml` builds the site on every pull request and publishes it when `main` changes.

| File | What it does |
| --- | --- |
| `build.py` | Renders the chapters, collects the search index and fills in `index.html` |
| `index.js`, `shared.js` | Search, the first three picks of each chapter, and reading progress |
| `world/` | Every brick scene, written with three.js. `main.js` runs them live, `shoot.js` poses them for pictures |
| `world.js` | The bundle built from `world/`. It is committed so that publishing needs no Node |
| `art/` | Room pictures used on the site |
| `fonts.py` | Subsets the display fonts. Rerun it when a heading uses a new character |

## Changing a scene

```bash
cd site/world && npm install
npm run build               # writes ../world.js
```

The pictures in `assets/readme/` and `site/art/` are photographs of the same scenes. To take them again (needs
Google Chrome, and Python with Pillow):

```bash
npm run shoot
./pictures.sh               # everything, about five minutes
./pictures.sh kernel        # one animation
```

Reading progress is stored in the visitor's browser (`localStorage`) and is never sent anywhere. The word map and
the attention scores are illustrative; the flower data, the classifier and the descent paths are computed.

The fonts are Fredoka and Resource Han Rounded, both under the SIL Open Font License (see `fonts/`). three.js is
under the MIT License.
