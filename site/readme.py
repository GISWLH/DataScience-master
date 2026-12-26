"""Write the seven chapters of docs/ into README.md, between its two chapter markers.

    python site/readme.py           # rewrite the chapters
    python site/readme.py --check   # only say whether README.md is up to date

Edit a chapter in docs/, never in the README. The shelves come from world/books.json, their pictures from
world/pictures.sh. Long lists of tutorials are folded.
"""
import html
import json
import re
import sys
from pathlib import Path

from build import FILES, LINK, ROOT, plain, read_chapter

README = ROOT / "README.md"
BEGIN, END = "<!-- 七章由 docs/ 生成：改 docs/ 里的文件，再运行 python site/readme.py -->", "<!-- 七章到此为止 -->"
FOLD = {"信号处理", "工具与数据集", "理论与实战", "专题教程", "大模型专题与实战", "工程架构与推理加速专题", "研究方向", "科研写作工具箱"}
SHELVES = json.loads((ROOT / "site/world/books.json").read_text(encoding="utf-8"))["shelves"]


def here(url, page):
    """A link written in docs/, seen from the README."""
    if re.match(r"(https?:|mailto:)", url):
        return url
    if url.startswith("#"):
        return f"docs/{page}{url}"
    if url.startswith("../README.md"):
        return "#chapters"
    if url.startswith("../"):
        return url[3:]
    m = re.fullmatch(r"([1-7])-[a-z-]+\.md", url)
    return f"#ch-{m.group(1)}" if m else f"docs/{url}"


def split(text, mark):
    """[(heading, text under it)], with whatever comes before the first heading under ''."""
    parts = re.split(rf"^{mark} (.+)$", text, flags=re.M)
    return [("", parts[0].strip())] * bool(parts[0].strip()) + [(parts[i].strip(), parts[i + 1].strip()) for i in range(1, len(parts), 2)]


def shelf(n, body):
    def link(book):
        if "file" in book:
            if (ROOT / "library").exists() and not (ROOT / "library" / book["file"]).exists():  # the site's workflow does not check library/ out
                raise SystemExit(f"library/ 里没有 {book['file']}")
            return f"library/{book['file']}"
        if "pdf" in book:
            return book["pdf"]
        for row in body.split("\n"):
            if row.startswith("|") and f"**{book['find']}**" in row and (found := LINK.search(row)):
                return found.group(2)
        for text, url in LINK.findall(body):
            if text == book["find"]:
                return url
        raise SystemExit(f"第 {n} 章没有找到：{book['find']}")

    out = []
    for i, book in enumerate(SHELVES[n - 1]):
        name = html.escape(book["find"])
        out.append(f'<a href="{html.escape(link(book))}"><img src="assets/readme/books/{n}-{i // 4 + 1}-{i % 4 + 1}.webp" width="25%" align="top" alt="{name}" title="{name}"></a>' + ("\n" if i % 4 == 3 else ""))
    return '<p align="center">\n' + "".join(out) + "</p>"


def without_covers(text):
    """The shelf shows the covers, so the tables under it do without that column."""
    out, cut = [], False
    for row in text.split("\n"):
        cut = row.startswith("| 封面") or (cut and row.startswith("|"))
        out.append("|" + row.split("|", 2)[2] if cut else row)
    return "\n".join(out)


def fold(name, text):
    text = re.sub(r"^#{3,5} (.+)$", r"**\1**", text, flags=re.M)
    return f"<details>\n<summary><b>{html.escape(name)}</b>（{len(LINK.findall(text))} 个链接）</summary>\n\n{text}\n\n</details>"


def section(name, text):
    if name not in FOLD:
        return f"### {name}\n\n" + re.sub(r"^### ", "#### ", without_covers(text), flags=re.M)
    parts = split(text, "###")
    if len(parts) > 18:
        names = [re.sub(r"（.*?）", "", h) for h, _ in parts]
        folds = [fold(f"{'、'.join(names[:4])}等 {len(names)} 个主题", text)]
    else:
        folds = [fold(h or name, t) for h, t in parts]
    return f"### {name}\n\n" + "\n\n".join(folds)


def chapter(n, path):
    c = read_chapter(path)
    body = LINK.sub(lambda m: f"[{m.group(1)}]({here(m.group(2), path.name)})", c["body"])
    first, *rest = split(body, "##")
    books = next((s for s in rest if s[0].startswith("书籍")), None)
    blocks = [
        f'<a id="ch-{n}"></a>\n\n## {n} · {c["title"]}',
        f'<img src="assets/readme/banner-{n}.webp" width="100%" alt="学完这一章：{c["can"]}">',
        c["about"],
        section(*first),
        f"### {books[0] if books else '书架'}\n\n点封面打开。\n\n{shelf(n, body)}",
    ]
    if books:
        blocks.append(section(*books).split("\n", 2)[2])
    blocks += [section(*s) for s in rest if s is not books]
    blocks.append(f'<p align="right"><a href="#chapters">回到七章目录</a> · <a href="docs/{path.name}">单独打开这一章</a></p>')
    return "\n\n".join(b.strip() for b in blocks)


def main():
    old = README.read_text(encoding="utf-8")
    head, tail = old[: old.index(BEGIN)], old[old.index(END) :]
    new = head + BEGIN + "\n\n" + "\n\n".join(chapter(n, p) for n, p in enumerate(FILES, 1)) + "\n\n" + tail
    if "--check" in sys.argv:
        sys.exit(0 if new == old else "README.md 里的七章和 docs/ 不一致，请运行 python site/readme.py")
    README.write_text(new, encoding="utf-8")
    print(f"README.md: {len(new.encode()) / 1e3:.0f} KB, {len(LINK.findall(new)) + new.count('<a href')} links")


if __name__ == "__main__":
    main()
