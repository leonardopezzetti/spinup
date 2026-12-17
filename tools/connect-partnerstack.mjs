#!/usr/bin/env node
/* Spinup helper: reads your approved PartnerStack programs and puts your referral links in MY_REFERRAL_LINKS (data.js).
   Usage:  node tools/connect-partnerstack.mjs      (run in a terminal, from the project root; run it again after each new approval)
   Key: the Partner API key of your PartnerStack account (your profile, API tab). It is hidden while typing, sent only to
   PartnerStack and never saved. It must never go in a file of this project: the project and the site are public.
   A link you already pasted by hand is kept. Nothing is published: commit and push data.js for that. */
import fs from "node:fs"; import vm from "node:vm";

const ask = q => new Promise(done => {   // hidden input: one dot per character, so a paste is visible
  if (!process.stdin.isTTY) { console.error("Run this in a terminal."); process.exit(1); }
  process.stdout.write(q); let v = ""; process.stdin.setRawMode(true); process.stdin.resume(); process.stdin.setEncoding("utf8");
  const on = t => { for (const c of t.replace(/\x1b\[[0-9;]*[~A-Za-z]/g, "")) {
    if (c === "\x03") { process.stdin.setRawMode(false); process.stdout.write("\n"); process.exit(130); }
    if (c === "\r" || c === "\n") { if (!v.trim()) continue; process.stdin.setRawMode(false); process.stdin.pause(); process.stdin.off("data", on); process.stdout.write("\n"); return done(v.trim()); }
    if (c === "\x7f") { if (v) { v = v.slice(0, -1); process.stdout.write("\b \b"); } } else if (c >= " ") { v += c; process.stdout.write("•"); }
  } };
  process.stdin.on("data", on);
});
const key = (process.env.PARTNERSTACK_API_KEY || await ask("Paste the PartnerStack API key, then press Enter: ")).replace(/^["']|["']$/g, "");
if (!/^[\x21-\x7e]{16,}$/.test(key)) { console.error(`This does not look like a whole API key (${key.length} characters received). Reveal it on PartnerStack and copy all of it. Nothing was changed.`); process.exit(1); }

const API = process.env.PARTNERSTACK_API_BASE || "https://api.partnerstack.com/api", all = [];
for (let after = "", more = true; more;) {
  let r, j; try { r = await fetch(`${API}/v2/partnerships?limit=250${after && "&starting_after=" + encodeURIComponent(after)}`, { headers: { Accept: "application/json", Authorization: "Bearer " + key } }); j = await r.json(); }
  catch { console.error("PartnerStack could not be reached. Nothing was changed."); process.exit(1); }
  if (!r.ok) { console.error(r.status === 401 || r.status === 403 ? "PartnerStack refused this key. Use the key of your PARTNER account, not a vendor key. Nothing was changed." : `PartnerStack answered ${r.status}: ${String(j.message || "").replaceAll(key, "[key]")}. Nothing was changed.`); process.exit(1); }
  const items = j.data?.items || []; all.push(...items);
  const last = items.at(-1)?.key; more = !!(j.data?.has_more && last && last !== after); after = last;
}

let src = fs.readFileSync("data.js", "utf8");
const { T, L } = vm.runInNewContext(src + ";({ T, L: MY_REFERRAL_LINKS })", {});
const host = u => { try { const x = new URL(u); return x.protocol === "https:" ? x.hostname.toLowerCase().replace(/^www\./, "") : ""; } catch { return ""; } };
const flat = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\b(inc|ltd|llc|gmbh|labs|affiliates?|partners?|program)\b/g, "").replace(/ /g, "");
const toolOf = p => {   // same website first, then exactly the same name; never a guess
  const h = host(p.link?.destination), k = Object.keys(T);
  return (h && k.find(x => h === T[x][1] || h.endsWith("." + T[x][1]))) || k.find(x => flat(T[x][0]) === flat(p.company?.name));
};
const added = [], kept = [], waiting = [], unknown = [];
for (const p of all.filter(p => !p.is_archived)) {
  const k = toolOf(p), name = k ? T[k][0] : p.company?.name || "?", url = p.link?.url;
  if (p.status !== "active") { if (k) waiting.push(`${name} (${String(p.status).replace("application-", "")})`); continue; }
  if (!k || !host(url)) { unknown.push(name + (k ? " (no link yet)" : "")); continue; }
  if (L[k]) { if (!added.includes(name)) kept.push(name + (L[k] === url ? "" : " (yours is different from PartnerStack's)")); continue; }
  const line = `  ${k}: ${JSON.stringify(url)},`, a = src.indexOf("const MY_REFERRAL_LINKS = {"), b = src.indexOf("\n};", a), re = new RegExp(`^  // ${k}: "".*$`, "m"), box = src.slice(a, b);
  src = src.slice(0, a) + (re.test(box) ? box.replace(re, () => line) : box + "\n" + line) + src.slice(b); L[k] = url; added.push(name);
}
vm.runInNewContext(src, {});   // stops here if data.js would no longer be valid
if (added.length) fs.writeFileSync("data.js", src);
const say = (t, l) => l.length && console.log(`${t}: ${l.join(", ")}`);
console.log(`${all.length} programs read from PartnerStack.`);
say(`Links added (${added.length})`, added); say("Already there", kept); say("Not approved", waiting); say("Skipped, not a Spinup tool or no link", unknown);
console.log(added.length ? "Saved in data.js. Commit and push it to publish the links." : "No new link: data.js was not changed.");
