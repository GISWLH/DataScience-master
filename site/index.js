/* The first three picks of each room, and the resource search. */
(() => {
  const D = window.ATLAS, $ = (id) => document.getElementById(id);

  document.querySelectorAll(".room").forEach((layer) => {
    const more = layer.querySelector(".more"), first = layer.querySelector(".first");
    first.inert = true;
    more.addEventListener("click", () => { const open = layer.classList.toggle("open"); more.setAttribute("aria-expanded", open); more.textContent = open ? "收起" : "先读这三份"; first.inert = !open; });
  });

  // ---------------------------------------------------------------- search
  const q = $("q"), list = $("results"), hits = $("hits"), rest = $("rest"), chips = [...document.querySelectorAll(".chips button")], PAGE = 24;
  const bag = D.items.map((i) => `${i[0]} ${i[3]} ${i[4]} ${D.chapters[i[2]].title}`.toLowerCase());
  let only = -1, shown = PAGE;
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "本站"; } };
  const mark = (text, words) => { const f = document.createDocumentFragment(); let at = 0; const low = text.toLowerCase(); while (at < text.length) { let best = -1, len = 0; for (const w of words) { const i = low.indexOf(w, at); if (i >= 0 && (best < 0 || i < best)) { best = i; len = w.length; } } if (best < 0) break; f.append(text.slice(at, best)); const m = document.createElement("mark"); m.textContent = text.slice(best, best + len); f.append(m); at = best + len; } f.append(text.slice(at)); return f; };
  function find() {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean), idle = !words.length && only < 0;
    const found = D.items.filter((i, n) => (only < 0 || i[2] === only) && (idle ? i[3] === "从这里开始" : words.every((w) => bag[n].includes(w))));
    hits.textContent = idle ? "先从每章的必读开始，或者输入关键词。" : found.length ? `找到 ${found.length} 份` : "没有找到。换个说法试试，或者用英文关键词。";
    list.replaceChildren(...found.slice(0, shown).map((i) => {
      const li = document.createElement("li"), a = document.createElement("a"), s = document.createElement("small");
      a.href = i[1]; a.append(mark(i[0], words)); if (/^https?:/.test(i[1])) a.rel = "noopener";
      s.append(`${D.chapters[i[2]].title} / ${i[3]} / ${host(i[1])}`); li.style.setProperty("--c", D.chapters[i[2]].colour); li.append(a);
      if (i[4] && i[4] !== i[0]) { const p = document.createElement("p"); p.append(mark(i[4], words)); li.append(p); }
      li.append(s); return li;
    }));
    rest.hidden = found.length <= shown;
  }
  q.addEventListener("input", () => { shown = PAGE; find(); });
  rest.addEventListener("click", () => { shown += PAGE * 2; find(); });
  chips.forEach((b) => b.addEventListener("click", () => { const k = +b.dataset.chapter; only = only === k ? -1 : k; shown = PAGE; chips.forEach((c) => c.setAttribute("aria-pressed", +c.dataset.chapter === only)); find(); }));
  find();
})();
