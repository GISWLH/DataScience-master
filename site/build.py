"""Build the website into site/dist from the same sources as the README.

    pip install markdown-it-py
    python site/build.py

docs/*.md become the chapter pages and the search index; assets/src draws the textures
and the tower. Everything loads through plain script tags, so dist/index.html also
works when opened straight from disk.
"""
import html
import json
import re
import shutil
import sys
from pathlib import Path
from urllib.parse import quote, unquote

from markdown_it import MarkdownIt

SITE = Path(__file__).resolve().parent
ROOT = SITE.parent
DIST = SITE / "dist"
sys.path.insert(0, str(ROOT / "assets" / "src"))
sys.dont_write_bytecode = True

import hero  # noqa: E402
import ideas  # noqa: E402
import strata  # noqa: E402
import terrain  # noqa: E402
import tower  # noqa: E402
from atlas import CHAPTER, INK  # noqa: E402

REPO = "https://github.com/GISWLH/DataScience-master"
FILES = sorted((ROOT / "docs").glob("[1-7]-*.md"))
GENERIC = {"PDF", "GitHub", "课程主页", "官网", "主页", "在线阅读", "课程", "视频", "代码", "教程", "链接", "网站", "电子书"}
LINK = re.compile(r"\[((?:[^\[\]]|\[[^\[\]]*\])*)\]\(((?:[^()\s]|\([^()\s]*\))+)\)")


def slugger():
    """GitHub's heading anchors."""
    seen = {}

    def slug(text):
        s = re.sub(r"[^\w\- ]", "", re.sub(r"<[^>]+>", "", text).strip().lower()).replace(" ", "-")
        k = seen.get(s, 0)
        seen[s] = k + 1
        return f"{s}-{k}" if k else s

    return slug


def plain(md):
    md = LINK.sub(r"\1", md)
    return html.unescape(re.sub(r"<[^>]+>|\*\*|`|:star:", "", md)).strip()


def resolve(url):
    """Links between chapters stay on the site; other repository files open on GitHub."""
    if re.match(r"(https?:|mailto:|#)", url):
        return url
    path, _, frag = url.partition("#")
    if re.fullmatch(r"[1-7]-[a-z-]+\.md", path):
        return path.replace(".md", ".html") + (f"#{frag}" if frag else "")
    if path == "../README.md":
        return "../index.html" + ("#chapters" if frag else "")
    target = (ROOT / "docs" / unquote(path)).resolve().relative_to(ROOT)
    return f"{REPO}/blob/main/{quote(str(target))}"


def read_chapter(path):
    text = path.read_text(encoding="utf-8")
    title = re.search(r"^# \d · (.+)$", text, re.M).group(1)
    english, can = re.search(r"^\*\*(.+?)\*\* · 学完这一层：(.+)$", text, re.M).groups()
    after = text[text.index(f"学完这一层：{can}") + len(f"学完这一层：{can}") :].strip()
    body = text[text.index("\n## ") + 1 :]
    body = body[: body.index('<p align="center"><img src="../assets/readme/step-')]
    return {"title": title, "english": english, "can": can, "about": after.split("\n\n")[0], "body": body, "page": path.stem + ".html"}


def render(body):
    md = MarkdownIt("commonmark", {"html": True}).enable("table")
    tokens, slug, toc = md.parse(body.replace(":star:", ' <span class="star" title="推荐">★</span>')), slugger(), []
    for i, t in enumerate(tokens):
        if t.type == "heading_open":
            words = plain(tokens[i + 1].content)
            t.attrSet("id", slug(words))
            if t.tag in ("h2", "h3"):
                toc.append((t.tag, t.attrGet("id"), words))
        for c in t.children or []:
            if c.type == "link_open":
                href = resolve(c.attrGet("href"))
                c.attrSet("href", href)
                if href.startswith("http"):
                    c.attrSet("rel", "noopener")
    out = md.renderer.render(tokens, md.options, {})
    out = re.sub(r'<img src="(https?://[^"]+)"', r'<img loading="lazy" referrerpolicy="no-referrer" src="\1"', out)
    return out.replace("<table>", '<div class="scroll"><table>').replace("</table>", "</table></div>"), toc


def resources(chapter, index):
    """Every link in a chapter as [title, url, chapter, section, note]."""
    out, seen, section, parent = [], set(), "", ""
    for row in chapter["body"].split("\n"):
        if m := re.match(r"(#{2,4}) (.+)", row):
            section = plain(m.group(2))
            continue
        bold = re.search(r"\*\*(.+?)\*\*", row)
        cells = [c.strip() for c in row.strip().strip("|").split("|")] if row.startswith("|") else []
        for text, url in LINK.findall(row):
            name = plain(text)
            if (name in GENERIC or len(name) < 3) and bold:
                name = plain(bold.group(1))
            if not name or (name, url) in seen:
                continue
            seen.add((name, url))
            note = plain(cells[-1]) if len(cells) > 2 and url not in cells[-1] else ""
            if not cells and (m := re.match(r"\d\. \[.*?\]\(.*?\)(?:（.*?）)?：(.+)", row)):
                note = plain(m.group(1))
            href = resolve(url)
            out.append([name, href if href.startswith("http") else f"chapters/{href}", index, section, note])
    return out


def picks(items):
    return [i for i in items if i[3] == "从这里开始"][:3]


def texture(k):
    """A layer's pattern on its own, fading out towards the text."""
    w, h, c, rules = 760, 300, CHAPTER[k], {}
    art = strata.TEXTURES[k](w - 60, h - 40, c, lambda name, rule: rules.setdefault(name, f"@keyframes {name}{{{rule}}}"))
    css = "".join(rules.values())
    if "swell" in rules:
        css += ".swell circle{transform-box:fill-box;transform-origin:center;animation:swell 5s ease-in-out infinite}"
    css += "@media (prefers-reduced-motion:reduce){*{animation:none!important}.go{display:none}}"
    soft = "" if k in (1, 2, 3, 5) else ' mask="url(#m)"'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMaxYMid slice"><style>{css}</style>'
        '<defs><linearGradient id="s"><stop offset=".04" stop-color="#000"/><stop offset=".28" stop-color="#fff"/></linearGradient>'
        f'<linearGradient id="v" x2="0" y2="1"><stop offset=".8" stop-opacity="0"/><stop offset="1"/></linearGradient>'
        f'<mask id="m" maskUnits="userSpaceOnUse" x="-20" y="-20" width="{w + 40}" height="{h + 40}"><rect x="-20" y="-20" width="{w + 40}" height="{h + 40}" fill="url(#s)"/><rect x="-20" width="{w + 40}" height="{h}" fill="url(#v)"/></mask></defs>'
        f'<g{soft}><g transform="translate({40 if not soft else 60} 20)">{art}</g></g></svg>'
    )


def edge(k, colour):
    """The wavy top of layer k, drawn over the layer above it."""
    pts = strata.wave(k, 1280, 30, 15)
    ink = strata.dark(CHAPTER[k], 0.5) if k < 7 else CHAPTER[6]
    seams = "".join(
        f'<path d="M{strata.line(pts, dy)}" fill="none" stroke="{ink}" stroke-width="{w}" stroke-opacity="{o}" vector-effect="non-scaling-stroke"/>'
        for dy, w, o in ((9, 3.4, 0.55), (19, 1.8, 0.4), (33, 1.1, 0.3))
    )
    return f'<svg class="edge" viewBox="0 0 1280 90" preserveAspectRatio="none" aria-hidden="true"><path d="M{strata.line(pts)}V90H-20z" fill="{colour}"/>{seams}</svg>'


def observatory():
    """The tower as inline SVG, one group per storey, bricks numbered for the drop-in."""
    U, W, H, oy = 22, 760, 860, 690
    tower.symbols.clear()
    floors = []
    for lv in range(7):
        mine = [b for b in tower.BRICKS if b[0] == lv]
        per = max(1, -(-len(mine) // 14))
        drops = ["".join(tower.use(U, *b) for b in mine[i : i + per]) for i in range(0, len(mine), per)]
        if lv == 6:
            drops += list(tower.dome(U))
        floors.append(f'<g class="floor" data-floor="{lv + 1}">' + "".join(f'<g class="drop" style="--i:{i}">{d}</g>' for i, d in enumerate(drops)) + "</g>")
    base = tower.use(U, 0, -tower.PLATE, tower.PLATE, -2, -2, 14, 14, tower.GROUND) + "".join(
        tower.use(U, 0, 0, 0.12, 2, y, 2, 1, "#d9c9a0", studs=False) for y in (10, 11)
    )
    return (
        f'<svg id="tower" viewBox="0 0 {W} {H}" role="img" aria-label="积木天文台"><defs>{tower.defs()}{tower.DOME_DEFS}</defs>'
        f'<g transform="translate({W / 2:.0f} {oy})">{base}{"".join(floors)}</g></svg>'
    )


def landscape():
    """The README's terrain without its lettering, for browsers that lack WebGL 2."""
    drawn = []
    keep, hero.save = hero.save, lambda name, svg: drawn.append(svg)
    hero.build("landscape", 1280, 800, terrain.View(1280, far=384, near=850, cx=835, focus=505, ratio=1.9, relief=0.40, rows=66, cols=124), "", "")
    hero.save = keep
    return drawn[0]


def fill(template, **values):
    return re.sub(r"\{\{(\w+)\}\}", lambda m: str(values[m.group(1)]), template)


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    (DIST / "chapters").mkdir(parents=True)
    shutil.copytree(SITE / "fonts", DIST / "fonts")
    for name in ("style.css", "shared.js", "terrain.js", "labs.js", "index.js"):
        shutil.copy(SITE / name, DIST / name)
    (DIST / "art").mkdir()
    for k in range(7):
        (DIST / "art" / f"layer-{k + 1}.svg").write_text(texture(k), encoding="utf-8")
    (DIST / "art" / "landscape.svg").write_text(landscape(), encoding="utf-8")

    chapters = [read_chapter(p) for p in FILES]
    items = [i for k, c in enumerate(chapters) for i in resources(c, k)]

    line = max((run for run, _ in terrain.contour(terrain.decision, 0)), key=len)
    data = {
        "matrix": [[round(v, 3) for v in r] for r in terrain.MATRIX],
        "points": terrain.DATA["points"],
        "sv": terrain.DATA["sv"], "coef": terrain.DATA["coef"], "b": terrain.DATA["b"], "gamma": terrain.DATA["gamma"],
        "boundary": [[round(x, 3), round(y, 3)] for x, y in line[::2]],
        "places": terrain.PLACES,
        "words": ideas.WORDS, "scores": ideas.SCORE,
        "chapters": [{"title": c["title"], "page": f"chapters/{c['page']}", "colour": CHAPTER[k]} for k, c in enumerate(chapters)],
        "items": items,
    }
    (DIST / "data.js").write_text("window.ATLAS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")

    bands = []
    for k, c in enumerate(chapters):
        mine = [i for i in items if i[2] == k]
        first = "".join(f'<li><a href="{html.escape(u)}" rel="noopener">{html.escape(t)}</a><p>{html.escape(note)}</p></li>' for t, u, _, _, note in picks(mine))
        bands.append(
            f'<article class="layer" style="--c:{CHAPTER[k]}">{edge(k, CHAPTER[k])}<img class="tex" src="art/layer-{k + 1}.svg" alt="" loading="lazy">'
            f'<div class="wrap"><span class="no">{k + 1}</span><div class="what"><h3><a href="chapters/{c["page"]}">{c["title"]}</a></h3><p class="can">{c["can"]}</p>'
            f'<p class="about">{html.escape(plain(c["about"]))}</p><div class="go"><a class="btn" href="chapters/{c["page"]}">打开这一章</a>'
            f'<button class="more" aria-expanded="false" aria-controls="first-{k + 1}">先读这三份</button></div></div></div>'
            f'<div class="first" id="first-{k + 1}"><div><ol class="wrap">{first}</ol></div></div></article>'
        )
    ticks = "".join(
        f'<li><label style="--c:{CHAPTER[k]}"><input type="checkbox" data-chapter="{k + 1}"><span class="brick">{k + 1}</span><b>{c["title"]}</b><small>{c["can"]}</small></label></li>'
        for k, c in reversed(list(enumerate(chapters)))
    )
    chips = "".join(f'<button aria-pressed="false" data-chapter="{k}" style="--c:{CHAPTER[k]}">{c["title"]}</button>' for k, c in enumerate(chapters))
    page = (SITE / "index.html").read_text(encoding="utf-8")
    ridges = f'<svg class="ridges" viewBox="0 0 1280 300" preserveAspectRatio="none" aria-hidden="true">{tower.ridges(1280, 300, 150)}</svg>'
    (DIST / "index.html").write_text(
        fill(page, layers="".join(bands), ticks=ticks, chips=chips, count=len(items), tower=observatory(), ridges=ridges, bottom=edge(7, INK), repo=REPO), encoding="utf-8"
    )

    shell = (SITE / "chapter.html").read_text(encoding="utf-8")
    for k, c in enumerate(chapters):
        body, toc = render(c["body"])
        menu = "".join(f'<li class="{tag}"><a href="#{i}">{html.escape(t)}</a></li>' for tag, i, t in toc)
        near = lambda j, label: "" if not 0 <= j < 7 else f'<a class="{label}" href="{chapters[j]["page"]}" style="--c:{CHAPTER[j]}"><small>{"上一章" if label == "prev" else "下一章"}</small>{j + 1} {chapters[j]["title"]}</a>'
        (DIST / "chapters" / c["page"]).write_text(
            fill(shell, n=k + 1, title=c["title"], can=c["can"], about=html.escape(plain(c["about"])), colour=CHAPTER[k], body=body, toc=menu, edge=edge((k + 1) % 7, INK), prev=near(k - 1, "prev"), next=near(k + 1, "next"), repo=REPO, source=FILES[k].name),
            encoding="utf-8",
        )
    size = sum(f.stat().st_size for f in DIST.rglob("*") if f.is_file())
    print(f"{len(chapters)} chapters, {len(items)} resources, {size / 1e6:.1f} MB in {DIST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
