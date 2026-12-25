#!/bin/sh
# Take the README's animations and the site's room pictures again: ./pictures.sh [hero|eigen|kernel|descent|attention|house|rooms ...]
# Run `npm install && npm run shoot` first. PYTHON must have Pillow.
set -eu
cd "$(dirname "$0")"
PY=${PYTHON:-python3}; OUT=${FRAMES:-$(mktemp -d)}; TO=../../assets/readme; mkdir -p "$TO" ../art
[ $# -gt 0 ] || set -- hero eigen kernel descent attention house rooms
frames() { case $1 in hero) echo 210;; eigen) echo 72;; kernel) echo 84;; descent) echo 96;; attention) echo 78;; house) echo 164;; esac; }
jobs() {
  for name in "$@"; do
    if [ "$name" = rooms ]; then
      echo "card-1 card-2 card-3 card-4 card-5 card-6 wide-7 heading-1 heading-2"; echo "banner-1 banner-2 banner-3 banner-4 banner-5 banner-6 banner-7"
      echo "stage-1 stage-2 stage-3 stage-4 stage-5 stage-6 stage-7"; echo "art-1 art-2 art-3 art-4 art-5 art-6 art-7 plain-hero"; continue
    fi
    n=$(frames "$name"); for m in "" :m; do echo "$name$m:still"; a=0; while [ $a -lt "$n" ]; do echo "$name$m:$a-$((a + 42))"; a=$((a + 42)); done; done
  done
}
[ -n "${FRAMES:-}" ] || jobs "$@" | xargs -P 5 -I{} sh -c "node shoot.mjs '$OUT' {}"
one() { $PY encode.py "$1" "$2" "$3"; }
for name in "$@"; do
  if [ "$name" = rooms ]; then
    for k in 1 2 3 4 5 6 7; do one 86 $TO/banner-$k.webp "$OUT/banner-$k.png"; one 86 $TO/stage-$k.webp "$OUT/stage-$k.png"; one 86 ../art/room-$k.webp "$OUT/art-$k.png"; done
    for k in 1 2 3 4 5 6; do one 88 $TO/card-$k.webp "$OUT/card-$k.png"; done
    one 88 $TO/card-7.webp "$OUT/wide-7.png"; one 88 $TO/heading.webp "$OUT/heading-1.png"; one 88 $TO/heading-m.webp "$OUT/heading-2.png"; one 80 ../art/landscape.webp "$OUT/plain-hero.png"; continue
  fi
  for m in "" -m; do one 84 "$TO/$name$m-still.webp" "$OUT/$name$m-still.png"; $PY encode.py "${QUALITY:-60}" "$TO/$name$m.webp" "$OUT/$name$m"-[0-9]*.png & done; wait
done
