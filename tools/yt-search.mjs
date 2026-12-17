#!/usr/bin/env node
/* Spinup helper: list YouTube search results for one query, without an API key.
   Usage:  node tools/yt-search.mjs "<query>" [recent|relevant]
     recent    (default) videos uploaded this year, sorted by views, then cut to the last 4 months
     relevant  YouTube's own relevance order, any age (for evergreen topics: judge by channel and views)
   Prints one line per video:  id | views | age | length | channel | title
   Used to fill VIDEOS in data.js; see "Video picks" in CLAUDE.md for the selection rule. */
const [query, mode = "recent"] = process.argv.slice(2);
if (!query) { console.error('usage: node tools/yt-search.mjs "<query>" [recent|relevant]'); process.exit(1); }
const sp = mode === "relevant" ? "EgIQAQ%3D%3D" : "CAMSBAgFEAE%3D";   // videos only | by view count + this year + videos
const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query) + "&sp=" + sp + "&hl=en&gl=US";

const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36", "Accept-Language": "en-US,en;q=0.9" } });
const html = await res.text();
const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
if (!m) { console.error("No results data in the page (HTTP " + res.status + "). YouTube may be rate-limiting: wait a minute and retry."); process.exit(2); }

const out = [];
const walk = o => {
  if (!o || typeof o !== "object") return;
  if (o.videoRenderer) {
    const v = o.videoRenderer, txt = x => x ? (x.simpleText || (x.runs || []).map(r => r.text).join("")) : "";
    out.push({ id: v.videoId, title: txt(v.title), channel: txt(v.ownerText), views: txt(v.viewCountText), age: txt(v.publishedTimeText), len: txt(v.lengthText) });
    return;
  }
  for (const k in o) walk(o[k]);
};
walk(JSON.parse(m[1]));

// "3 weeks ago" / "Streamed 2 months ago" -> age in months (minutes, hours, days, weeks count as < 1)
// YouTube writes ages both long ("3 weeks ago") and short ("2mo ago", "1y ago")
const months = a => { const x = a.match(/(\d+)\s*(year|yr|y|month|mo|week|wk|w|day|d|hour|hr|h|minute|min)/); if (!x) return 99; return x[2][0] === "y" ? x[1] * 12 : x[2].startsWith("mo") ? +x[1] : 0; };
const list = out.filter(v => v.id && v.len && (mode === "relevant" || months(v.age) <= 4));
if (!list.length) console.log("(no videos" + (mode === "recent" ? " from the last 4 months: try a broader query or `relevant`" : "") + ")");
for (const v of list.slice(0, 15)) console.log([v.id, v.views, v.age, v.len, v.channel, v.title].join(" | "));
