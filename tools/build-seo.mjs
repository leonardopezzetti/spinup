/* Spinup: the pages search engines read. Called by build-site.mjs, writes only into dist/.
   - /ideas/<slug>   one page per business, from data.js + the FREE part in playbooks/guide-content.js (never from private/)
   - /ideas          index of all ideas, plus the collections in HUBS
   - /random-business-idea-generator   a working generator with filters (the wheel itself, on the home page, targets "random business generator wheel")
   - llms.txt        a plain summary for AI assistants
   - sitemap.xml, robots.txt, 404.html, and a plain list of ideas inside the wheel page for crawlers that do not run scripts
   Change UPDATED only when the content really changes: it is the date shown to readers and search engines. */
import fs from "node:fs";
import vm from "node:vm";

const SITE = "https://spinup.quest", PUBLISHED = "2026-12-19", UPDATED = "2026-12-20";
const load = (f, names) => vm.runInNewContext(fs.readFileSync(f, "utf8") + `;({${names}})`, {});
const { B, LV, T, PRICE, MY_REFERRAL_LINKS, slugOf, guideHref } = load("data.js", "B,LV,T,PRICE,MY_REFERRAL_LINKS,slugOf,guideHref");
const { GUIDE } = load("playbooks/guide-content.js", "GUIDE");

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const url = b => "/ideas/" + slugOf(b[0]);
const guide = b => "/" + guideHref(b[0]).replace(".html", "");
const short = s => { let t = s.split(/[.:]|, | such as | with /)[0]; if (t.split(" ").length > 9) t = t.split(" and ")[0]; return t; };
const money = s => { const m = s.split("–").pop().match(/([\d.]+)(k?)/); return m[1] * (m[2] ? 1000 : 1); };   // upper end of "$0–40", "$500–3k"
const toolLink = k => `<a href="${esc(MY_REFERRAL_LINKS[k] || "https://" + T[k][1])}" target="_blank" rel="noopener${MY_REFERRAL_LINKS[k] ? " sponsored" : ""}">${esc(T[k][0])}</a>${MY_REFERRAL_LINKS[k] ? ' <span class="aff">Affiliate</span>' : ""}`;
const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1);

const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Spinup", url: SITE + "/", logo: SITE + "/icons/icon-192.png", email: "official.spinup@gmail.com", sameAs: ["https://x.com/SpinupX"] };
const crumbs = items => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) });
const itemList = a => ({ "@type": "ItemList", numberOfItems: a.length, itemListElement: a.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b[0], url: SITE + url(b) })) });
const ld = graph => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;

const GEN = "/random-business-idea-generator";

/* ---------- facts worth quoting, always counted from data.js ---------- */
const weeks = s => { const m = s.match(/(\d+)–(\d+) (week|month)/); return m[2] * (m[3] === "month" ? 4.345 : 1); };   // slow end of "2–6 weeks"
const isService = b => b[1] === "Service" || /Agency/.test(b[1]);
const FAST = [...B].sort((x, y) => weeks(x[4]) - weeks(y[4])), fast10 = FAST.filter(b => weeks(b[4]) <= weeks(FAST[9][4]));
const FACTS = [
  `${B.filter(b => b[3].startsWith("$0")).length} of the ${B.length} ideas can start at $0, using free plans and your own time.`,
  `${B.filter(b => money(b[3]) <= 50).length} of the ${B.length} cost $50 or less to start, even at the high end of the estimate.`,
  `${B.filter(b => weeks(b[4]) <= 4).length} of the ${B.length} can bring in first revenue within about four weeks.`,
  `${fast10.filter(isService).length} of the ${fast10.length} fastest ideas are services sold to clients, not products or channels.`
];
const METHOD = "Startup cost covers the tools needed in the first weeks, not your time or paid ads. Time to first revenue assumes steady part-time work. All figures are Spinup's own estimates for comparing ideas, not survey results or promises.";
const factBox = `<section id="facts"><h2>What the ${B.length} ideas have in common</h2><ul class="do">${FACTS.map(f => `<li>${f}</li>`).join("")}</ul><p style="margin-top:14px;color:var(--mute);font-size:14px">${METHOD}</p></section>`;

/* ---------- collections: each needs its own reason to exist and its own text ---------- */
const by = l => B.filter(b => b[2] === l);
const HUBS = [
  { slug: "beginner", label: "Beginner", c: LV[0][1], items: by(0), title: n => `${n} Beginner Online Business Ideas, With Costs and Steps`, h1: "Online business ideas for beginners",
    text: ["These ideas need no team, no code and very little money. Most of them run on one skill you can practise in public: cutting clips, designing simple files, or posting every day in one niche.", "If you want to be paid soon, start with a service such as clipping or subtitles, because one client is enough. Pages, newsletters and print products cost about the same but need more weeks before anyone buys."] },
  { slug: "intermediate", label: "Intermediate", c: LV[1][1], items: by(1), title: n => `${n} Intermediate Online Business Ideas to Start Solo`, h1: "Intermediate online business ideas",
    text: ["You can run all of these alone, but they ask for a skill people already pay for, or for the patience to build an audience first. Expect a few paid tools and regular outreach.", "Services such as ghostwriting or short-form editing usually pay first. Channels, blogs and communities take longer, and depend on you publishing after the first month feels quiet."] },
  { slug: "advanced", label: "Advanced", c: LV[2][1], items: by(2), title: n => `${n} Advanced Online Business Ideas: Agencies, SaaS, Stores`, h1: "Advanced online business ideas",
    text: ["Agencies, small software products and stores. These work best if you have already sold something online, because the hard part is delivery and sales, not the idea.", "Budget for tools before the first sale, and keep the first offer narrow: one industry, one problem, one price."] },
  { slug: "expert", label: "Expert", c: LV[3][1], items: by(3), title: n => `${n} Ambitious Online Business Ideas for Experienced Founders`, h1: "Expert-level online business ideas",
    text: ["The biggest projects on the wheel: they need more money, more months and often other people. First revenue is usually measured in months, not weeks.", "Most of them have a smaller version among the beginner and intermediate ideas. Running that first is a cheap way to find out whether you enjoy the work."] },
  { slug: "low-cost", label: "Under $50", c: "#34c759", items: B.filter(b => money(b[3]) <= 50).sort((x, y) => money(x[3]) - money(y[3])), title: n => `${n} Online Businesses You Can Start With Under $50`, h1: "Online businesses to start with under $50",
    text: ["Every idea here has an estimated startup cost of $50 or less, sorted from the cheapest. The estimate covers the tools in the first weeks, not your time or paid ads.", "Low cost does not mean quick: compare the time to first revenue as well. The cheapest way in is nearly always a service, since your first client pays for the tools."] },
  { slug: "ai", label: "AI", c: "#0a84ff", items: B.filter(b => /\bAI\b|Vibe|Virtual Talent/.test(b[0]) || b[1].startsWith("AI")), title: n => `${n} AI Business Ideas You Can Start Online`, h1: "AI business ideas",
    text: ["Businesses where AI does a real part of the work: making video, images, voice or music, answering customers, or helping you write the software itself.", "AI makes production cheaper for everybody, so it is rarely the selling point. Pick one type of customer, show work made for them, and say clearly when something was generated."] }
];

const CSS = `.nav2{display:flex;gap:8px;margin-left:auto}.crumbs{max-width:1120px;margin:20px auto 0;padding:0 24px;font-size:13px;color:var(--mute)}.crumbs a{text-decoration:none}.crumbs a:hover{text-decoration:underline}
.cover h1{max-width:18ch;text-wrap:balance}.steps{padding:0;list-style:none;display:grid;gap:10px}.steps li{display:flex;gap:14px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px}.steps .num{width:34px;height:34px;border-radius:11px;font-size:15px}.steps b{display:block}.steps p{color:var(--mute);font-size:15px;margin-top:2px}
.do{padding-left:20px;display:grid;gap:8px}.ideas{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.idea{display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:18px;text-decoration:none;transition:transform .3s var(--ease),border-color .2s}.idea:hover{transform:translateY(-2px);border-color:rgba(0,0,0,.22)}.idea b{font-size:17px;letter-spacing:-.02em;line-height:1.25}.idea span{font-size:14px;color:var(--mute);line-height:1.45;flex:1}.idea small{font-size:12px;font-weight:500;color:var(--mute)}
.one{max-width:1120px;margin:0 auto;padding:32px 24px 72px}.pills{display:flex;flex-wrap:wrap;gap:8px}.pills a{padding:9px 15px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:14px;font-weight:600;text-decoration:none}.pills a:hover{border-color:rgba(0,0,0,.25)}.pills a[aria-current]{background:#111;color:#fff}
.tbl-x{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:20px}.tbl-x table{width:100%;border-collapse:collapse;font-size:15px}.tbl-x th,.tbl-x td{text-align:left;padding:12px 16px;border-bottom:1px solid var(--line);white-space:nowrap}.tbl-x td:last-child{white-space:normal}.tbl-x tr:last-child td{border:0}.tbl-x th{font-size:13px;color:var(--mute);font-weight:600}
.foot{max-width:1120px;margin:0 auto;padding:24px 24px 48px;border-top:1px solid var(--line);font-size:13px;color:var(--mute)}.foot nav{display:flex;flex-wrap:wrap;gap:6px 18px;margin-bottom:12px}.hubtxt p{font-size:17px}
.gen{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:12px;align-items:end;background:#fff;border:1px solid var(--line);border-radius:24px;padding:18px}.gen label{display:grid;gap:6px;font-size:13px;font-weight:600;color:var(--mute)}.gen select{font:inherit;font-size:16px;font-weight:500;color:var(--ink);height:48px;padding:0 12px;border:1px solid var(--line);border-radius:14px;background:var(--bg);width:100%}.gen .btn{height:48px;justify-content:center}@media(max-width:760px){.gen{grid-template-columns:minmax(0,1fr)}}
@media(max-width:480px){.top .btn{padding:9px 13px}.cover{padding:0 12px}.crumbs{padding:0 20px}.one{padding:28px 16px 56px}.tbl-x th,.tbl-x td{padding:11px 10px;font-size:14px}.cmp td:first-child{white-space:normal}.cmp th:nth-child(4),.cmp td:nth-child(4){display:none}}`;

function page({ path, title, desc, graph, body, color = "#0a84ff", type = "website", robots }) {
  const t = esc(title), d = esc(desc);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
${robots ? `<meta name="robots" content="${robots}">` : `<link rel="canonical" href="${SITE + path}">
<meta name="robots" content="max-image-preview:large,max-snippet:-1">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Spinup"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}">
<meta property="og:url" content="${SITE + path}"><meta property="og:image" content="${SITE}/icons/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@SpinupX">`}
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" href="/icons/icon-192.png" sizes="192x192"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/playbooks/playbook.css"><link rel="stylesheet" href="/ideas.css">
${graph ? ld(graph) : ""}
</head>
<body style="--c:${color}">
<header class="top"><a class="back" href="/"><i></i>Spinup</a><nav class="nav2" aria-label="Main"><a class="btn ghost" href="/ideas">All ideas</a><a class="btn" href="/">Spin the wheel</a></nav></header>
${body}
<footer class="foot"><nav aria-label="Idea collections"><a href="/ideas">All ${B.length} ideas</a>${HUBS.map(h => `<a href="/ideas/${h.slug}">${h.label}</a>`).join("")}<a href="${GEN}">Random idea generator</a><a href="/playbooks/legal">Terms and privacy</a><a href="/playbooks/partners">Advertise</a></nav>
<p>Cost, timing and income figures are rough estimates for orientation, not guarantees. Links marked Affiliate can earn Spinup a commission at no extra cost to you.</p></footer>
</body>
</html>
`;
}
const trail = items => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([n, p], i) => i < items.length - 1 ? `<a href="${p}">${esc(n)}</a> / ` : `<span aria-current="page">${esc(n)}</span>`).join("")}</nav>`;
const tile = b => `<a class="idea" href="${url(b)}"><b>${esc(b[0])}</b><span>${esc(b[6])}</span><small>${LV[b[2]][0]} · ${b[3]} · ${b[4]}</small></a>`;
const pills = cur => `<nav class="pills" aria-label="Collections"><a href="/ideas"${cur ? "" : ' aria-current="page"'}>All</a>${HUBS.map(h => `<a href="/ideas/${h.slug}"${cur === h.slug ? ' aria-current="page"' : ""}>${h.label}</a>`).join("")}</nav>`;

function ideaPage(b) {
  const [name, cat, lv, cost, first, range, pitch, steps, tools] = b, G = GUIDE[name], g = G.steps[0], path = url(b), hub = HUBS[lv];
  const near = B.filter(x => x !== b).map(x => [x, x[8].filter(k => tools.includes(k)).length * 2 + (x[1] === cat ? 2 : 0) + (x[2] === lv ? 1 : 0)]).sort((p, q) => q[1] - p[1] || p[0][0].localeCompare(q[0][0])).slice(0, 6).map(p => p[0]);
  const way = [["Spinup", "/"], ["Ideas", "/ideas"], [hub.label, "/ideas/" + hub.slug], [name, path]];
  const title = `${name}: How to Start, Costs & Tools`;
  const tail = ` Startup cost ${cost}, 5 steps and a 30-day plan.`, desc = pitch + tail;
  const graph = [ORG, crumbs(way),
    { "@type": "Article", "@id": SITE + path + "#article", headline: title, description: desc, image: SITE + "/icons/share.jpg", inLanguage: "en", datePublished: PUBLISHED, dateModified: UPDATED, author: { "@id": SITE + "/#org" }, publisher: { "@id": SITE + "/#org" }, mainEntityOfPage: SITE + path },
    { "@type": "Product", name: `${name}: full step-by-step guide`, description: `All five steps of the ${name} guide, with tasks, examples, AI prompts and a printable PDF.`, image: SITE + "/icons/share.jpg", brand: { "@type": "Brand", name: "Spinup" }, offers: { "@type": "Offer", price: String(PRICE.single), priceCurrency: "USD", availability: "https://schema.org/InStock", url: SITE + path } }];
  const body = `${trail(way)}
<div class="cover"><div class="cover-in">
  <div class="tags"><span class="tag">${LV[lv][0]}</span><span class="tag">${esc(cat)}</span></div>
  <h1>${esc(name)}: how to start</h1>
  <p class="promise">${esc(pitch)}</p>
  <div class="facts"><div class="fact"><small>Startup cost</small><b>${cost}</b></div><div class="fact"><small>First revenue</small><b>${first}</b></div><div class="fact"><small>Rough range</small><b>${range}</b></div><div class="fact"><small>Level</small><b>${LV[lv][0]}</b></div></div>
</div></div>
<div class="wrap">
<aside class="side"><h6>On this page</h6><ol class="toc"><li><a href="#fit">Is it for you?</a></li><li><a href="#steps">The 5 steps</a></li><li><a href="#plan">30-day plan</a></li><li><a href="#step-1">Step 1 in detail</a></li><li><a href="#cost">Cost and tools</a></li><li><a href="#similar">Similar ideas</a></li></ol></aside>
<main>
<section id="fit"><h2>Is ${esc(name)} right for you?</h2><p class="lead">${esc(G.intro)}</p><p style="margin-top:14px"><strong>In short:</strong> ${esc(name)} costs about ${cost} to start and takes roughly ${first} to bring in first revenue. The first step: ${esc(steps[0])}</p></section>
<section id="steps"><h2>How to start in ${steps.length} steps</h2><ol class="steps">${steps.map((s, i) => `<li><span class="num">${i + 1}</span><div>${esc(s)}</div></li>`).join("")}</ol></section>
<section id="plan"><h2>Your first 30 days</h2><div class="weeks">${G.week.map(w => `<div class="week"><p>${esc(w)}</p></div>`).join("")}</div></section>
<section id="step-1"><div class="kicker">Step 1 in detail</div><h2>${esc(short(steps[0]))}</h2><p>${esc(g.why)}</p>
<h3>What to do</h3><ol class="do">${g.tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ol>
<h3>You are done when</h3><p>${esc(g.done)}</p>
<div class="stack" style="margin-top:20px"><div class="example"><div class="lab">Example · illustrative</div><p>${esc(g.example)}</p></div><div class="warn"><div class="lab">Common mistake</div><p>${esc(g.mistake)}</p></div></div>
<p style="margin-top:20px"><a class="btn big" href="${guide(b)}">Open the full guide</a></p>
<p style="color:var(--mute);font-size:14px">Step 1 is free. The other four steps, with tasks, examples and AI prompts, cost $${PRICE.single} once.</p></section>
<section id="cost"><h2>What it costs and what you need</h2><p>Plan for about ${cost} to get going, and roughly ${first} before the first revenue. Both are estimates: your niche and the hours you put in change them.</p>
<div class="tbl-x" style="margin-top:16px"><table><thead><tr><th>Tool</th><th>What it is for</th></tr></thead><tbody>${tools.map(k => `<tr><td>${toolLink(k)}</td><td>${esc(T[k][2])}</td></tr>`).join("")}</tbody></table></div></section>
<section id="similar"><h2>Similar ideas</h2><div class="ideas">${near.map(tile).join("")}</div><p style="margin-top:16px"><a href="/ideas/${hub.slug}">All ${hub.items.length} ${hub.label.toLowerCase()} ideas</a></p></section>
</main>
</div>`;
  return page({ path, title, desc, graph, body, color: LV[lv][1], type: "article" });
}

function hubPage(h) {
  const n = h ? h.items.length : B.length, path = h ? "/ideas/" + h.slug : "/ideas";
  const items = h ? h.items : HUBS.slice(0, 4).flatMap(x => x.items), way = [["Spinup", "/"], ["Ideas", "/ideas"]].concat(h ? [[h.label, path]] : []);
  const title = h ? h.title(n) : `${n} Online Business Ideas, With Costs, Steps and Tools`, h1 = h ? h.h1 : `${n} online business ideas`;
  const text = h ? h.text : [`Every business on the Spinup wheel, from a $0 clipping service to a funded creator brand. Each page shows what it costs to start, how long the first sale usually takes, the five steps and the tools.`, "Not sure where to look? Choose a level, or let the wheel choose for you."];
  const desc = h ? `${n} ideas compared by startup cost and time to first revenue. ${{ "low-cost": "Sorted from the cheapest, with steps and tools for each.", ai: "Video, voice, agents and software, with steps and tools for each." }[h.slug] || "Each one has five steps, a 30-day plan and the tools to use."}` : `Compare ${n} online business ideas by startup cost, difficulty and time to first revenue. Each has five steps, a 30-day plan and the tools to use.`;
  const table = h ? `<section><h2>Compare cost and time</h2><div class="tbl-x cmp"><table><thead><tr><th>Idea</th><th>Startup cost</th><th>First revenue</th><th>Type</th></tr></thead><tbody>${items.map(b => `<tr><td><a href="${url(b)}">${esc(b[0])}</a></td><td>${b[3]}</td><td>${b[4]}</td><td>${esc(b[1])}</td></tr>`).join("")}</tbody></table></div></section>` : "";
  const groups = h ? `<section><h2>What each one involves</h2><div class="ideas">${items.map(tile).join("")}</div></section>` : HUBS.slice(0, 4).map(x => `<section><h2>${x.label}</h2><p style="margin-bottom:16px"><a href="/ideas/${x.slug}">Compare the ${x.items.length} ${x.label.toLowerCase()} ideas</a></p><div class="ideas">${x.items.map(tile).join("")}</div></section>`).join("");
  const body = `${trail(way)}<main class="one"><section class="hubtxt"><h1 style="font-size:clamp(34px,6vw,60px);font-weight:600;letter-spacing:-.04em;line-height:1.05;margin-bottom:16px">${h1}</h1>${text.map(p => `<p>${p}</p>`).join("")}<div style="margin-top:22px">${pills(h && h.slug)}</div>${h ? "" : `<p style="margin-top:18px"><a href="${GEN}">Get a random business idea</a> by level, budget and speed.</p>`}</section>${h ? "" : factBox}${table}${groups}</main>`;
  return page({ path, title, desc, body, color: h ? h.c : "#0a84ff", graph: [ORG, crumbs(way), { "@type": "CollectionPage", name: h1, description: desc, url: SITE + path, inLanguage: "en", publisher: { "@id": SITE + "/#org" }, mainEntity: itemList(items) }] });
}

function generatorPage() {
  const title = "Random Business Idea Generator: Free, No Sign-Up", desc = `Get a random business idea in one click. Filter ${B.length} online businesses by level, budget and speed, then open the steps, costs and tools for each.`;
  const way = [["Spinup", "/"], ["Random business idea generator", GEN]];
  const data = JSON.stringify(B.map(b => [b[0], b[6], b[2], b[3], b[4], slugOf(b[0]), money(b[3]), Math.round(weeks(b[4]) * 10) / 10])).replace(/</g, "\\u003c");
  const start = ["Etsy Printables", "Clipping for Creators", "AI Automation Agency"].map(n => B.find(b => b[0] === n));
  const qa = [
    ["How does the random business generator work?", `It picks at random from ${B.length} online businesses that match your filters, and does not repeat one until you have seen them all. Nothing is written by AI on the spot: every idea has a page with its steps, costs and tools.`],
    ["Does it generate business names?", "No. It gives you a business to start, not a name for one. Choose the business first: the name is easier once you know who it is for."],
    ["Is there a wheel version?", `Yes. <a href="/">Spin the random business generator wheel</a> to land on one of the same ${B.length} ideas.`],
    ["What should I do with an idea I get?", "Give it one hour before you judge it: open its page and do the first step. If the first step bores you, generate another one. If it does not, stay with it for 30 days."]
  ];
  const body = `${trail(way)}<main class="one">
<section class="hubtxt"><h1 style="font-size:clamp(34px,6vw,60px);font-weight:600;letter-spacing:-.04em;line-height:1.05;margin-bottom:16px">Random business idea generator</h1><p>Press the button to get a real online business you could start, with its cost, time to first revenue and five steps. Free, no sign-up.</p></section>
<section aria-label="Generator"><form class="gen" id="gen"><label>Level<select id="gl"><option value="">Any level</option>${LV.map((l, i) => `<option value="${i}">${l[0]}</option>`).join("")}</select></label><label>Budget<select id="gb"><option value="">Any budget</option><option value="50">Up to $50</option><option value="100">Up to $100</option><option value="500">Up to $500</option></select></label><label>First revenue<select id="gw"><option value="">Any time</option><option value="4">Within 4 weeks</option><option value="13">Within 3 months</option></select></label><button class="btn big" type="submit">Generate ideas</button></form>
<div class="ideas" id="out" aria-live="polite" style="margin-top:16px">${start.map(tile).join("")}</div><p id="gn" style="margin-top:12px;font-size:14px;color:var(--mute)">Three examples. Press the button for new ones.</p></section>
<section><h2>Prefer to leave it to a wheel?</h2><p>The Spinup wheel holds the same ${B.length} businesses. Pull the lever and it lands on one.</p><p style="margin-top:16px"><a class="btn" href="/">Spin the wheel</a></p></section>
${factBox}
<section><h2>Questions</h2>${qa.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("")}</section>
<section><h2>Browse instead</h2>${pills("none")}</section></main>
<script>(()=>{const D=${data},L=${JSON.stringify(LV.map(l => l[0]))},$=i=>document.getElementById(i),e=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");let bag=[],key="";
$("gen").addEventListener("submit",ev=>{ev.preventDefault();const l=$("gl").value,b=$("gb").value,w=$("gw").value,k=[l,b,w].join(),P=D.filter(d=>(l===""||d[2]==l)&&(!b||d[6]<=+b)&&(!w||d[7]<=+w));
if(!P.length){$("out").innerHTML="";$("gn").textContent="No idea matches all three filters. Try a bigger budget or more time.";return}
if(k!==key){bag=[];key=k}const got=[];while(got.length<Math.min(3,P.length)){if(!bag.length){bag=P.filter(d=>!got.includes(d));for(let i=bag.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[bag[i],bag[j]]=[bag[j],bag[i]]}}got.push(bag.pop())}
$("out").innerHTML=got.map(d=>'<a class="idea" href="/ideas/'+d[5]+'"><b>'+e(d[0])+'</b><span>'+e(d[1])+'</span><small>'+L[d[2]]+' · '+d[3]+' · '+d[4]+'</small></a>').join("");$("gn").textContent=P.length+(P.length===1?" idea matches":" ideas match")+" your filters."})})()</script>`;
  return page({ path: GEN, title, desc, body, graph: [ORG, crumbs(way), { "@type": "WebApplication", name: "Random business idea generator", url: SITE + GEN, description: desc, applicationCategory: "BusinessApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", inLanguage: "en", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": SITE + "/#org" } }] });
}

const llms = () => `# Spinup

> Spinup (${SITE}/) is a random business generator wheel: spin it and it picks one of ${B.length} online businesses, with the startup cost, time to first revenue, five steps and the tools. Spinning, the outlines and the first step of every guide are free. Full guides cost $${PRICE.single} each or $${PRICE.bundle} for all ${B.length}, paid once.

## Key facts

${FACTS.map(f => "- " + f).join("\n")}

${METHOD}

## Tools

- [Random business generator wheel](${SITE}/): spin to get one of ${B.length} businesses
- [Random business idea generator](${SITE + GEN}): filter by level, budget and time to first revenue

## Collections

- [All ${B.length} ideas](${SITE}/ideas)
${HUBS.map(h => `- [${h.h1}](${SITE}/ideas/${h.slug}): ${h.items.length} ideas compared`).join("\n")}

## Ideas

${B.map(b => `- [${b[0]}](${SITE + url(b)}): ${b[6]} Level: ${LV[b[2]][0]}. Startup cost: ${b[3]}. First revenue: ${b[4]}.`).join("\n")}
`;

export function buildSeo(out) {
  const missing = B.filter(b => !GUIDE[b[0]]?.steps?.[0]?.tasks); if (missing.length) throw new Error("no free guide text for " + missing.map(b => b[0]));
  const slugs = B.map(b => slugOf(b[0])).concat(HUBS.map(h => h.slug)); if (new Set(slugs).size !== slugs.length) throw new Error("two ideas share an address");
  fs.rmSync(out + "/ideas", { recursive: true, force: true }); fs.mkdirSync(out + "/ideas", { recursive: true });
  const files = [], paths = ["/", GEN], put = (f, s) => { fs.writeFileSync(out + "/" + f, s); files.push(f); };
  put("ideas.css", CSS); put(GEN.slice(1) + ".html", generatorPage()); put("llms.txt", llms());
  put("8641e2e5a0f9e6681e5298ccb27c4f49.txt", "8641e2e5a0f9e6681e5298ccb27c4f49");   // IndexNow: a public file that proves the site is ours when telling Bing about changed pages
  put("ideas.html", hubPage()); paths.push("/ideas");
  for (const h of HUBS) { put(`ideas/${h.slug}.html`, hubPage(h)); paths.push("/ideas/" + h.slug); }
  for (const b of B) { put(`ideas/${slugOf(b[0])}.html`, ideaPage(b)); paths.push(url(b)); }
  paths.push("/playbooks/partners");
  put("404.html", page({ title: "Page not found | Spinup", desc: "This page does not exist.", robots: "noindex", body: `<main class="one" style="text-align:center;padding-top:110px"><h1 style="letter-spacing:-.04em">This page does not exist</h1><p style="margin:12px auto 24px">The address may be wrong, or the page has moved.</p><a class="btn big" href="/ideas">See all ideas</a></main>` }));
  put("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `<url><loc>${SITE + p}</loc><lastmod>${UPDATED}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  put("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

  // the wheel page becomes the home page; its cards are drawn by script, so crawlers also get a plain version that the script replaces
  const cards = HUBS.slice(0, 4).flatMap(h => h.items).map(b => `<article class="card"><h3><a href="${url(b)}">${esc(b[0])}</a></h3><p>${esc(b[6])}</p></article>`).join("");
  const home = fs.readFileSync("business-wheel.html", "utf8"), slot = '<div class="grid" id="grid"></div>';
  if (home.split(slot).length !== 2 || home.split("<!--ld-->").length !== 2) throw new Error("business-wheel.html: card grid or <!--ld--> marker not found");
  put("index.html", home.replace(slot, () => `<div class="grid" id="grid">${cards}</div>`).replace("<!--ld-->", () => ld([ORG, { "@type": "WebApplication", name: "Spinup random business generator wheel", url: SITE + "/", description: `A wheel that picks one of ${B.length} online businesses at random and shows its cost, steps and tools.`, applicationCategory: "BusinessApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", inLanguage: "en", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": SITE + "/#org" } }, { "@type": "WebSite", "@id": SITE + "/#site", name: "Spinup", url: SITE + "/", inLanguage: "en", publisher: { "@id": SITE + "/#org" } }])));
  return files;
}
