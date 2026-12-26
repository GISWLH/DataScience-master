"""Build the website into site/dist from the same sources as the README.

    pip install markdown-it-py
    python site/build.py

docs/*.md become the chapter pages and the search index. world.js and art/ are made from
world/ (see README.md). Everything loads through plain script tags, so dist/index.html
also works when opened straight from disk.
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
# One colour per chapter, and the ink that reads on it. Shared with world/rooms.js.
CHAPTER = ["#0b62bd", "#1c86bd", "#23853a", "#fdc814", "#f47b20", "#d3201b", "#7a53a8"]
ON = ["#fff", "#fff", "#fff", "#1d2227", "#1d2227", "#fff", "#fff"]

REPO = "https://github.com/GISWLH/DataScience-master"
FILES = sorted((ROOT / "docs").glob("[1-7]-*.md"))
GENERIC = {"PDF", "pdf", "GitHub", "课程主页", "官网", "主页", "在线阅读", "课程", "视频", "代码", "教程", "链接", "网站", "电子书"}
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
    english, can = re.search(r"^\*\*(.+?)\*\* · 学完这一章：(.+)$", text, re.M).groups()
    after = text[text.index(f"学完这一章：{can}") + len(f"学完这一章：{can}") :].strip()
    body = text[text.index("\n## ") + 1 :]
    body = body[: body.index('<p align="center"><img src="../assets/readme/stage-')]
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
        last_name = ""
        for text, url in LINK.findall(row):
            name = plain(text)
            if name in GENERIC or len(name) < 3:
                if bold:
                    name = plain(bold.group(1))
                elif last_name:
                    name = f"{last_name} ({name})"
            else:
                last_name = name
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


def fill(template, **values):
    return re.sub(r"\{\{(\w+)\}\}", lambda m: str(values[m.group(1)]), template)


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    (DIST / "chapters").mkdir(parents=True)
    shutil.copytree(SITE / "fonts", DIST / "fonts")
    for name in ("style.css", "shared.js", "index.js", "world.js"):
        shutil.copy(SITE / name, DIST / name)
    shutil.copytree(SITE / "art", DIST / "art")

    chapters = [read_chapter(p) for p in FILES]
    items = [i for k, c in enumerate(chapters) for i in resources(c, k)]

    data = {"chapters": [{"title": c["title"], "page": f"chapters/{c['page']}", "colour": CHAPTER[k]} for k, c in enumerate(chapters)], "items": items}
    (DIST / "data.js").write_text("window.ATLAS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")

    rooms = []
    for k, c in enumerate(chapters):
        mine = [i for i in items if i[2] == k]
        first = "".join(f'<li><a href="{html.escape(u)}" rel="noopener">{html.escape(t)}</a><p>{html.escape(note)}</p></li>' for t, u, _, _, note in picks(mine))
        rooms.append(
            f'<article class="room" style="--c:{CHAPTER[k]};--on:{ON[k]}"><a href="chapters/{c["page"]}" tabindex="-1" aria-hidden="true"><img src="art/room-{k + 1}.webp" width="1200" height="860" alt="" loading="lazy"></a>'
            f'<div class="label"><span class="no">{k + 1}</span><div class="what"><h3><a href="chapters/{c["page"]}">{c["title"]}</a></h3><p class="can">{c["can"]}</p>'
            f'<p class="about">{html.escape(plain(c["about"]))}</p><div class="go"><a class="btn" href="chapters/{c["page"]}">打开这一章</a>'
            f'<button class="more" aria-expanded="false" aria-controls="first-{k + 1}">先读这三份</button></div></div>'
            f'<div class="first" id="first-{k + 1}"><div><ol>{first}</ol></div></div></div></article>'
        )
    ticks = "".join(
        f'<li><label style="--c:{CHAPTER[k]};--on:{ON[k]}"><input type="checkbox" data-chapter="{k + 1}"><span class="brick">{k + 1}</span><b>{c["title"]}</b><small>{c["can"]}</small></label></li>'
        for k, c in enumerate(chapters)
    )
    chips = "".join(f'<button aria-pressed="false" data-chapter="{k}" style="--c:{CHAPTER[k]};--on:{ON[k]}">{c["title"]}</button>' for k, c in enumerate(chapters))
    page = (SITE / "index.html").read_text(encoding="utf-8")
    (DIST / "index.html").write_text(fill(page, rooms="".join(rooms), ticks=ticks, chips=chips, count=len(items), repo=REPO), encoding="utf-8")

    shell = (SITE / "chapter.html").read_text(encoding="utf-8")
    for k, c in enumerate(chapters):
        body, toc = render(c["body"])
        menu = "".join(f'<li class="{tag}"><a href="#{i}">{html.escape(t)}</a></li>' for tag, i, t in toc)
        near = lambda j, label: "" if not 0 <= j < 7 else f'<a class="btn {label}" href="{chapters[j]["page"]}" style="--c:{CHAPTER[j]};--on:{ON[j]}"><small>{"上一章" if label == "prev" else "下一章"}</small>{j + 1} {chapters[j]["title"]}</a>'
        (DIST / "chapters" / c["page"]).write_text(
            fill(shell, n=k + 1, title=c["title"], can=c["can"], about=html.escape(plain(c["about"])), colour=CHAPTER[k], on=ON[k], body=body, toc=menu, prev=near(k - 1, "prev"), next=near(k + 1, "next"), repo=REPO, source=FILES[k].name),
            encoding="utf-8",
        )
    size = sum(f.stat().st_size for f in DIST.rglob("*") if f.is_file())
    print(f"{len(chapters)} chapters, {len(items)} resources, {size / 1e6:.1f} MB in {DIST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
