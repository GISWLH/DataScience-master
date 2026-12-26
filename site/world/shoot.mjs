// Photograph the scenes for the README and the site.
//   node shoot.mjs OUT job...    job: hero[:m][:0-42|:still], banner-3, art-3, stage-4, shelf-4-2, heading-1, plain-hero
// Then turn the frames into pictures with encode.py. Needs Google Chrome; set CHROME to its path if it is elsewhere.
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url"; import puppeteer from "puppeteer-core";
const [out, ...jobs] = process.argv.slice(2), here = path.dirname(fileURLToPath(import.meta.url)); fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: [...(process.platform === "darwin" ? ["--use-angle=metal"] : []), "--enable-gpu", "--ignore-gpu-blocklist", "--allow-file-access-from-files"] });
const page = await browser.newPage(), quit = (code) => { browser.process().kill("SIGKILL"); process.exit(code); }; setTimeout(() => { console.log("timed out"); quit(1); }, 110000);
page.on("console", (m) => { if (["error", "warn"].includes(m.type())) console.log(m.text().slice(0, 700)); }); page.on("pageerror", (e) => { console.log(e.message); quit(1); });
await page.goto(`file://${here}/shoot.html`); await page.evaluate(() => Promise.all([document.fonts.load('900 20px "DSM Round"', "数"), document.fonts.load('500 20px "DSM Round"', "数"), document.fonts.load('900 20px "DSM Latin"', "a")]));
const save = async (name, call) => fs.writeFileSync(path.join(out, `${name}.png`), Buffer.from((await page.evaluate(call)).split(",")[1], "base64")), t0 = Date.now(); let n = 0;
if (jobs.some((j) => j.startsWith("shelf-"))) { // covers come from the picture host that docs/ links to; COVERS is a folder that keeps them between runs
  const keep = process.env.COVERS || path.join(out, "covers"); fs.mkdirSync(keep, { recursive: true });
  for (const name of await page.evaluate("covers()")) {
    const key = path.basename(name), file = path.join(keep, key);
    if (!fs.existsSync(file) || fs.statSync(file).size < 1000) {
      const candidates = name.startsWith("http")
        ? [name]
        : [`https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/${name}`, `https://imagecollection.oss-cn-beijing.aliyuncs.com/office/${name}`];
      let ok = false, lastErr = "";
      for (const url of candidates) {
        try {
          execFileSync("curl", ["-fsSL", "--max-time", "25", "-o", file, url], { stdio: "ignore" });
          if (fs.existsSync(file) && fs.statSync(file).size > 1000) { ok = true; break; }
        } catch (e) { lastErr = `${url}: ${e.message}`; }
      }
      if (!ok) throw Error(`${name}: ${lastErr}`);
    }
    await page.evaluate((n, u) => cover(n, u), name, `data:image/png;base64,${fs.readFileSync(file, "base64")}`);
  }
}
for (const job of jobs) {
  const row = job.match(/^shelf-(\d+)-(\d+)$/); if (row) { await save(job, `shelf(${row[1]},${row[2]})`); n++; continue; }
  const one = job.match(/^(banner|art|stage|heading|plain)-(\w+)$/);
  if (one) { const [, kind, k] = one; await save(job, kind === "stage" ? `stage(${k})` : kind === "heading" ? `heading(${k === "2"})` : kind === "plain" ? "plain()" : `chapter(${k},"${kind}")`); n++; continue; }
  const [name, ...flags] = job.split(":"), m = flags.includes("m"), r = flags.find((f) => /^\d+-\d+$/.test(f)), total = await page.evaluate(`count("${name}")`), [a, z] = r ? r.split("-").map(Number) : [0, total];
  for (const i of flags.includes("still") ? ["still"] : Array.from({ length: Math.max(0, Math.min(z, total) - a) }, (_, j) => a + j)) { const file = `${name}${m ? "-m" : ""}-${i === "still" ? i : String(i).padStart(3, "0")}`; if (fs.existsSync(path.join(out, `${file}.png`))) continue; await save(file, `frame("${name}",${i === "still" ? '"still"' : i},${m})`); n++; }
}
console.log(jobs.join(" "), n, "pictures", `${((Date.now() - t0) / 1000).toFixed(1)}s`); quit(0);
