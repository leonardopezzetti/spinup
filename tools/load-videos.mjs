#!/usr/bin/env node
/* Spinup helper: load picked videos into VIDEOS in data.js.
   Reads playbooks/content/videos-*.json  ({ "<business name>": [ {id,title,channel,…} ×5 ] }),
   checks every id against YouTube's oEmbed endpoint (exists, public, embeddable; takes the real
   title and channel from there), then rewrites the `const VIDEOS={…};` block in data.js.
   A video whose owner disabled embedding is stored as [id, title, channel, "link"] and opens on YouTube.
   A video that is gone becomes null: that step falls back to a YouTube search link.
   Usage:  node tools/load-videos.mjs          (run from the project root) */
import fs from "node:fs";

const dir = "playbooks/content", picks = {};
for (const f of fs.readdirSync(dir).filter(f => /^videos-\d+\.json$/.test(f)).sort())
  Object.assign(picks, JSON.parse(fs.readFileSync(dir + "/" + f, "utf8")));

const src = fs.readFileSync("data.js", "utf8");
const names = [...src.matchAll(/^\["([^"]+)","[^"]+",\d,/gm)].map(m => m[1]);   // business names, in file order
const check = async v => {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + v.id));
      if (r.ok) { const d = await r.json(); return [v.id, d.title, d.author_name]; }
      if (r.status === 401 || r.status === 403) return [v.id, v.title, v.channel, "link"];   // public but embedding is off: link out, never embed
      if (r.status === 404 || r.status === 400) return null;   // gone or private
    } catch (e) {}
    await new Promise(r => setTimeout(r, 1500));
  }
  return null;
};

const out = {}, failed = [];
let ok = 0;
for (const n of names) {
  const p = picks[n]; if (!p) continue;
  out[n] = [];
  for (let j = 0; j < 5; j++) {
    const v = p[j] && /^[\w-]{11}$/.test(p[j].id) ? await check(p[j]) : null;
    out[n].push(v); if (v) ok++; else failed.push(n + " · step " + (j + 1) + " · " + (p[j] ? p[j].id : "missing"));
  }
}

const a = src.indexOf("const VIDEOS={"), b = src.indexOf("\n};", a);
if (a < 0 || b < 0) { console.error("VIDEOS block not found in data.js"); process.exit(1); }
const block = "const VIDEOS={\n" + Object.keys(out).map(n => JSON.stringify(n) + ":[\n" + out[n].map(v => JSON.stringify(v)).join(",\n") + "]").join(",\n") + "\n};";
fs.writeFileSync("data.js", src.slice(0, a) + block + src.slice(b + 3));
console.log("businesses with picks: " + Object.keys(out).length + " of " + names.length + " · videos verified: " + ok + " · failed: " + failed.length);
if (failed.length) console.log(failed.join("\n"));
const missing = names.filter(n => !out[n]); if (missing.length) console.log("no picks for: " + missing.join(", "));
