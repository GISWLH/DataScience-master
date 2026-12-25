# Website and artwork

The interactive version of the README, at <https://giswlh.github.io/DataScience-master/>. The site, its search index
and the seven chapters in the README are all built from `docs/`: edit a chapter there, then run both scripts.

```bash
pip install markdown-it-py
python site/readme.py       # rewrites the chapters in README.md
python site/build.py        # writes site/dist
open site/dist/index.html   # no server needed
```

`.github/workflows/pages.yml` builds the site on every pull request and publishes it when `main` changes.

| File | What it does |
| --- | --- |
| `build.py` | Renders the chapters, collects the search index and fills in `index.html` |
| `readme.py` | Copies the chapters into the README, with a bookshelf for each and long lists folded |
| `index.js`, `shared.js` | Search, the first three picks of each chapter, and reading progress |
| `world/` | Every brick scene, written with three.js. `main.js` runs them live, `shoot.js` poses them for pictures. `books.json` lists the books on the shelves |
| `world.js` | The bundle built from `world/`. It is committed so that publishing needs no Node |
| `art/` | Room pictures used on the site |
| `fonts.py` | Subsets the display fonts. Rerun it when a heading uses a new character |

## Changing a scene

```bash
cd site/world && npm install
npm run build               # writes ../world.js
```

The pictures in `assets/readme/` and `site/art/` are photographs of the same scenes. To take them again (needs
Google Chrome, ffmpeg with SVT-AV1, and Python with Pillow):

```bash
npm run shoot
./pictures.sh               # everything, about five minutes
./pictures.sh kernel        # one animation
./pictures.sh shelves       # the bookshelves
```

The animations are AVIF, about a third of the size of WebP. Browsers without AVIF, and visitors who prefer less
motion, get a still.

Reading progress is stored in the visitor's browser (`localStorage`) and is never sent anywhere. The word map and
the attention scores are illustrative; the flower data, the classifier and the descent paths are computed.

The fonts are Fredoka and Resource Han Rounded, both under the SIL Open Font License (see `fonts/`). three.js is
under the MIT License.
