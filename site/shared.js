/* Which chapters this reader has finished. Kept in the browser only. */
window.Read = (() => {
  const KEY = "dsm-read";
  let done;
  try { done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { done = new Set(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* private mode */ } };
  return {
    has: (n) => done.has(n),
    count: () => done.size,
    set(n, on) { on ? done.add(n) : done.delete(n); save(); },
    clear() { done.clear(); save(); },
  };
})();

/* The top bar steps aside while reading down and returns on the way up. */
(() => {
  const bar = document.querySelector(".top"), dark = document.getElementById("atlas");
  if (!dark) return;
  let last = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY, past = y > dark.offsetTop + dark.offsetHeight - 80;
    bar.classList.toggle("solid", past);
    if (Math.abs(y - last) > 6) { bar.classList.toggle("away", past && y > last); last = y; }
  }, { passive: true });
})();
