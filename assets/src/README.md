# README artwork

Everything in `assets/readme/` is generated here. The README is one tall dark poster cut into slices that sit
edge to edge, so that each slice can link to its chapter. Files ending in `-m` are the phone layout.

| Output | Source |
| --- | --- |
| `hero.svg` | `hero.py`, surfaces in `terrain.py`, data in `terrain.json` |
| `idea-*.svg` | `ideas.py` |
| `route.svg`, `layer-1…7.svg`, `chapter-1…7.svg` | `strata.py` |
| `tower.svg`, `step-1…7.svg` | `tower.py`, bricks in `bricks.py` |

```bash
for f in hero ideas strata tower; do python $f.py; done
```

Python's standard library is enough. Colours and slice helpers live in `atlas.py`. Text is drawn as outlines
cached in `glyphs.json`, because an SVG shown as an image cannot load fonts. To use a character that is not
cached yet:

```bash
npm i @fontsource/geologica @fontsource/source-serif-4 @fontsource/noto-serif-sc @fontsource/noto-sans-sc @fontsource/noto-sans @fontsource/noto-sans-math
pip install fonttools
BRICK_FONTS=node_modules/@fontsource python hero.py
```

`idea-*-still.webp` are single frames of the idea slices, served to readers who prefer reduced motion.

## What the pictures show

- **Hero:** one surface in five states. The matrix is illustrative. The density and the classifier come from 100
  Iris samples (versicolor and virginica, petal length and sepal width); the classifier is an RBF support vector
  machine with 93% training accuracy. The loss surface is made up, and the path on it is real gradient descent
  with momentum. The map of word meanings is illustrative.
- **eigen:** a symmetric matrix (eigenvalues 1.78, 1.04, 0.56) applied gradually to a sphere.
- **kernel:** each point is lifted by `x² + y²`, after which a flat plane separates the two classes.
- **descent:** SGD with and without momentum (0.95) on the hero's loss surface, same start and learning rate
  (0.02), 260 steps. Final losses are 1.52 and 0.28.
- **attention:** scores set by hand to illustrate pronoun resolution, then passed through a real softmax. They
  do not come from a trained model.
- **Layers:** 1, Fourier partial sums of a square wave (1, 2, 3, 5, 9 and 25 terms). 2, the Iris density as a dot
  grid. 3, a decision tree fitted to the same samples. 4 to 7 are illustrative.

Lettering uses Geologica, Source Serif 4, Noto Serif SC and Noto Sans, all under the SIL Open Font License.
