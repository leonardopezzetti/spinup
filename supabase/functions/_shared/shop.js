/* Spinup shop logic, shared by the two edge functions. Plain JS with everything passed in, so it also runs in the tests. */
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Cache-Control": "no-store" };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const SESSION = /^cs_(test|live)_[A-Za-z0-9]{20,200}$/, UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i, SLUG = /^[a-z0-9-]{1,80}$/, PROMO = /^[a-z0-9]{3,40}$/i;

export function createShop({ stripe, webhookSecret, live, db, getUser, cryptoProvider }) {
  /* Read a checkout session fresh from Stripe and store what it says now. Every event and the return page end up here,
     so duplicates, retries and events out of order all give the same row. Returns "paid", "refunded", "pending" or null (not ours). */
  async function sync(id) {
    const s = await stripe.checkout.sessions.retrieve(id, { expand: ["payment_intent.latest_charge"] });
    const product = s.metadata?.spinup, email = s.customer_details?.email;
    if (!SLUG.test(product || "") || s.livemode !== live) return null;
    if (s.status !== "complete" || s.payment_status === "unpaid") return "pending";
    if (!email) throw new Error("no email on " + id);
    const pi = s.payment_intent, status = pi?.latest_charge?.refunded ? "refunded" : "paid";
    await db("record_purchase", { p: {
      session_id: s.id, product, email, status, livemode: s.livemode, amount: s.amount_total, currency: s.currency, payment_intent: pi?.id ?? null,
      user_id: UUID.test(s.client_reference_id || "") ? s.client_reference_id : null
    } });
    return status;
  }

  /* What is this discount code worth? Only to show the right total before the payment page: Stripe checks it again and has the last word.
     Codes tied to one customer or to first orders are refused, because payment links cannot check them for guests. */
  async function promo(code) {
    const c = PROMO.test(code) && (await stripe.promotionCodes.list({ code, active: true, limit: 1, expand: ["data.promotion.coupon.applies_to"] })).data[0], k = c && c.promotion?.coupon;
    if (!k || !k.valid || c.customer || c.customer_account || c.restrictions?.first_time_transaction || (k.amount_off && k.currency !== "usd") || !(k.percent_off || k.amount_off)) return null;
    const ids = k.applies_to?.products, min = c.restrictions?.minimum_amount_currency === "usd" ? c.restrictions.minimum_amount : 0;
    const only = ids?.length ? (await Promise.all(ids.slice(0, 100).map(id => stripe.products.retrieve(id)))).map(p => p.metadata?.spinup).filter(Boolean) : null;
    return { code: c.code.toUpperCase(), percent: k.percent_off || 0, amount: k.amount_off || 0, min: min || 0, only };   // amounts in cents; only = the products it works on, null = all
  }

  return {
    /* called by Stripe */
    async webhook(req) {
      if (req.method !== "POST") return json({ error: "method" }, 405);
      let e;
      try { e = await stripe.webhooks.constructEventAsync(await req.text(), req.headers.get("stripe-signature") || "", webhookSecret, undefined, cryptoProvider); }
      catch (_) { return json({ error: "signature" }, 400); }
      try {
        const o = e.data.object; let id = null;
        if (e.type === "checkout.session.completed" || e.type === "checkout.session.async_payment_succeeded") id = o.id;
        else if (e.type === "charge.refunded" && o.payment_intent) id = (await stripe.checkout.sessions.list({ payment_intent: typeof o.payment_intent === "string" ? o.payment_intent : o.payment_intent.id, limit: 1 })).data[0]?.id;
        return json({ received: true, result: id ? await sync(id) : null });
      } catch (err) { console.error(e.type, e.id, err?.message); return json({ error: "retry" }, 500); }   // Stripe sends it again later
    },

    /* called by the site. Body: { promo: code } -> { promo: {…} | null }, or { slug?, sessions?: [ids paid in this browser], claim?: id just returned from Stripe }
       Answer: { email, products, key? (opens that one guide), claimed?: { status, product, email } } */
    async access(req) {
      if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
      if (req.method !== "POST") return json({ error: "method" }, 405);
      const q = await req.json().catch(() => null); if (!q || typeof q !== "object") return json({ error: "request" }, 400);
      if (typeof q.promo === "string") { try { return json({ promo: await promo(q.promo.trim()) }); } catch (err) { console.error("promo", err?.message); return json({ error: "server" }, 500); } }
      const ok = x => typeof x === "string" && SESSION.test(x);
      const sessions = (Array.isArray(q.sessions) ? q.sessions : []).filter(ok).slice(0, 10), claim = ok(q.claim) ? q.claim : null;
      try {
        const bearer = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
        const user = bearer ? await getUser(bearer) : null;
        if (bearer && !user) return json({ error: "signin" }, 401);
        const out = { email: user?.email ?? null };
        if (claim) {
          let status = null;
          try { status = await sync(claim); } catch (err) { if (err?.statusCode !== 404) throw err; }   // made-up id
          out.claimed = { status }; sessions.push(claim);
        }
        const rows = user || sessions.length ? await db("owned_products", { p_email: user?.email ?? null, p_user: user?.id ?? null, p_sessions: sessions, p_live: live }) : [];
        out.products = [...new Set(rows.map(r => r.product))];
        const mine = claim && rows.find(r => r.session_id === claim);
        if (mine) Object.assign(out.claimed, { product: mine.product, email: mine.email });
        if (typeof q.slug === "string" && SLUG.test(q.slug) && (out.products.includes("all") || out.products.includes(q.slug))) out.key = await db("guide_key", { p_slug: q.slug });
        return json(out);
      } catch (err) { console.error("access", err?.message); return json({ error: "server" }, 500); }
    }
  };
}

/* ---- wiring to Supabase ---- */
/* the signed-in person, or null. Customers: only sign-ins that prove the email (code or link) count, never a password.
   The owner (app_metadata.spinup_owner, which only the database can set) is the opposite: only the password counts, never an email link. */
export const userReader = (url, key, fetcher = fetch) => async token => {
  const r = await fetcher(url + "/auth/v1/user", { headers: { apikey: key, Authorization: "Bearer " + token } });
  if (r.status === 401 || r.status === 403) return null;
  if (!r.ok) throw new Error("auth " + r.status);
  const u = await r.json(); let amr = [];
  try { amr = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).amr || []; } catch (_) { return null; }
  if (!u.email || !u.email_confirmed_at || !amr.length || amr.some(a => a.method === "anonymous")) return null;
  const password = amr.some(a => a.method === "password");
  if (password !== (u.app_metadata?.spinup_owner === true)) return null;
  return { id: u.id, email: u.email.toLowerCase() };
};
export const dbCaller = (url, key, fetcher = fetch) => async (fn, args) => {
  // new secret keys go only in "apikey"; the older service_role key is a JWT and also needs Authorization
  const r = await fetcher(url + "/rest/v1/rpc/" + fn, { method: "POST", headers: { apikey: key, "Content-Type": "application/json", ...(key.startsWith("eyJ") ? { Authorization: "Bearer " + key } : {}) }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error(fn + " " + r.status + " " + (await r.text()).slice(0, 200));
  const t = await r.text(); return t ? JSON.parse(t) : null;
};
