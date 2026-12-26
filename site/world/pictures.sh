#!/bin/sh
# Take the README's pictures and the site's room pictures again: ./pictures.sh [house|hero|eigen|kernel|descent|attention|rooms|shelves ...]
# Run `npm install && npm run shoot` first. PYTHON must have Pillow, and ffmpeg must be installed.
# FRAMES names a folder of frames: those already in it are used again, so an interrupted run can go on.
set -eu
cd "$(dirname "$0")"
PY=${PYTHON:-python3}; OUT=${FRAMES:-$(mktemp -d)}; TO=../../assets/readme; mkdir -p "$TO/books" ../art "$OUT"
[ $# -gt 0 ] || set -- house hero eigen kernel descent attention rooms shelves
frames() { case $1 in house) echo 182;; hero) echo 210;; eigen) echo 72;; kernel) echo 84;; descent) echo 96;; attention) echo 78;; esac; }
rows=$($PY -c 'import json; s=json.load(open("books.json"))["shelves"]; print(" ".join(f"{n}-{r}" for n,b in enumerate(s,1) for r in range(1,len(b)//4+1)))')
jobs() {
  for name in "$@"; do
    case $name in
      rooms) echo "banner-1 banner-2 banner-3 banner-4 banner-5 banner-6 banner-7 heading-1 heading-2"; echo "stage-1 stage-2 stage-3 stage-4 stage-5 stage-6 stage-7"; echo "art-1 art-2 art-3 art-4 art-5 art-6 art-7 plain-hero";;
      shelves) for r in $rows; do echo "shelf-$r"; done;;
      *) n=$(frames "$name"); for m in "" :m; do echo "$name$m:still"; a=0; while [ $a -lt "$n" ]; do echo "$name$m:$a-$((a + 42))"; a=$((a + 42)); done; done;;
    esac
  done
}
jobs "$@" | xargs -P 5 -I{} sh -c "node shoot.mjs '$OUT' {}"
still() { $PY encode.py still "$1" "$2" "$OUT/$3.png"; }
for name in "$@"; do
  case $name in
    rooms) for k in 1 2 3 4 5 6 7; do still 86 $TO/banner-$k.webp banner-$k; still 86 $TO/stage-$k.webp stage-$k; still 86 ../art/room-$k.webp art-$k; done
      still 88 $TO/heading.webp heading-1; still 88 $TO/heading-m.webp heading-2; still 80 ../art/landscape.webp plain-hero;;
    shelves) for r in $rows; do $PY encode.py row 84 "$TO/books/$r" 4 "$OUT/shelf-$r.png"; done;;
    *) for m in "" -m; do still 84 "$TO/$name$m-still.webp" "$name$m-still"; $PY encode.py clip "${CRF:-32}" "$TO/$name$m.avif" "$OUT/$name$m" & done; wait;;
  esac
done
