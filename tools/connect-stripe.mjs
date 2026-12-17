#!/usr/bin/env node
/* Spinup helper: connects Stripe to the Supabase functions with one pasted key, then creates the payment links.
     1. creates the Stripe webhook (or replaces the one this tool made before)  2. stores the key and the webhook secret in Supabase
     3. runs tools/setup-stripe.mjs with the same key
   Usage:  node tools/connect-stripe.mjs [--site http://localhost:4321]     (run in a terminal, after "npx supabase login" and "npx supabase link")
   Key: restricted (rk_…), with write on Webhook Endpoints, Products, Prices, Payment Links and read on Checkout Sessions, PaymentIntents, Charges, Coupons, Promotion Codes.
   In the sandbox the standard test key (sk_test_…) is fine too. The key is hidden while typing and is never printed. */
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import vm from "node:vm"; import { spawnSync } from "node:child_process";

const C = vm.runInNewContext(fs.readFileSync("playbooks/account-config.js", "utf8") + ";ACCOUNT_CONFIG", {}), ref = (C.url.match(/^https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];
if (!ref) { console.error("playbooks/account-config.js has no Supabase address."); process.exit(1); }
const ask = q => new Promise(done => {   // hidden input: one dot per character, so a paste is visible
  if (!process.stdin.isTTY) { console.error("Run this in a terminal, or set STRIPE_SECRET_KEY."); process.exit(1); }
  process.stdout.write(q); let v = ""; process.stdin.setRawMode(true); process.stdin.resume(); process.stdin.setEncoding("utf8");
  const on = t => { for (const c of t.replace(/\x1b\[[0-9;]*[~A-Za-z]/g, "")) {
    if (c === "\x03") { process.stdin.setRawMode(false); process.stdout.write("\n"); process.exit(130); }
    if (c === "\r" || c === "\n") { if (!v.trim()) continue; process.stdin.setRawMode(false); process.stdin.pause(); process.stdin.off("data", on); process.stdout.write("\n"); return done(v.trim()); }
    if (c === "\x7f") { if (v) { v = v.slice(0, -1); process.stdout.write("\b \b"); } } else if (c >= " ") { v += c; process.stdout.write("•"); }
  } };
  process.stdin.on("data", on);
});
const key = (process.env.STRIPE_SECRET_KEY || await ask("Paste the Stripe secret key, then press Enter: ")).replace(/^["']|["']$/g, "");
if (!/^(sk|rk)_(test|live)_\w+$/.test(key)) {
  console.error(/^pk_/.test(key) ? "This is the publishable key (pk_…). Copy the SECRET key instead: it starts with sk_test_." : /[•*.…]/.test(key) ? "This is the shortened key shown on the page. Click it on Stripe to reveal and copy the whole key." : /^whsec_/.test(key) ? "This is a webhook secret. Copy the secret API key: it starts with sk_test_." : `This is not a Stripe secret key (${key.length} characters received). It starts with sk_test_.`);
  process.exit(1);
}
if (/_live_/.test(key) && /localhost|127\.0\.0\.1/.test(process.argv.join(" "))) { console.error("This is a LIVE key (real payments), but --site is your own computer. Nothing was changed. Use the sandbox key: it starts with sk_test_."); process.exit(1); }
const API = process.env.STRIPE_API_BASE || "https://api.stripe.com", url = C.url.replace(/\/$/, "") + "/functions/v1/stripe-webhook";
const stripe = async (method, p, body) => {
  const r = await fetch(API + "/v1/" + p, { method, headers: { Authorization: "Bearer " + key, "Stripe-Version": "2026-11-18.endive" }, ...(body ? { body: new URLSearchParams(body) } : {}) }), j = await r.json();
  if (!r.ok) { console.error("Stripe: " + String(j.error?.message || r.status).replaceAll(key, "[key]")); process.exit(1); } return j;
};
for (const r of ["promotion_codes", "coupons", "products", "checkout/sessions"]) await stripe("GET", r + "?limit=1");   // stops here, with nothing changed, when the key misses a permission the shop needs
const old = (await stripe("GET", "webhook_endpoints?limit=100")).data.filter(w => w.url === url);
const hook = await stripe("POST", "webhook_endpoints", [["url", url], ["api_version", "2026-11-18.endive"], ["description", "Spinup purchases"], ...["checkout.session.completed", "checkout.session.async_payment_succeeded", "charge.refunded"].map(e => ["enabled_events[]", e])]);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "spinup-")), file = path.join(dir, "env"); let ok;
try {
  fs.writeFileSync(file, `STRIPE_SECRET_KEY=${key}\nSTRIPE_WEBHOOK_SECRET=${hook.secret}\n`, { mode: 0o600 });
  ok = spawnSync("npx", ["--yes", "supabase", "secrets", "set", "--env-file", file, "--remote=" + ref, "--yes"], { stdio: ["ignore", "ignore", "inherit"] }).status === 0;
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
if (!ok) { await stripe("DELETE", "webhook_endpoints/" + hook.id); console.error("Supabase did not accept the secrets. Run  npx supabase login  and try again."); process.exit(1); }
for (const w of old) await stripe("DELETE", "webhook_endpoints/" + w.id);   // only after the new one works, so no purchase is missed
console.log("Webhook and secrets ready. Creating the payment links…");
process.exit(spawnSync("node", ["tools/setup-stripe.mjs", ...process.argv.slice(2)], { stdio: "inherit", env: { ...process.env, STRIPE_SECRET_KEY: key } }).status ?? 1);
