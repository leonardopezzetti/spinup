/* Spinup account: sign-in by email code, list of bought guides, and opening the encrypted guides (locked/*.json).
   The key of a guide comes from the "access" function, which gives it only to people who bought it; it is never stored here.
   In this browser (localStorage): spinup-auth (sign-in), spinup-guest (checkouts paid here without signing in, valid 24 hours),
   spinup-owned (names of bought guides, only to show the right buttons). */
const ACCOUNT = (() => {
  const C = ACCOUNT_CONFIG, on = /^https?:\/\//.test(C.url) && !!C.key && (C.open || location.hostname === "localhost"), DAY = 864e5;
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const fail = (code, msg) => Object.assign(new Error(msg || code), { code });
  const post = async (path, body, token) => {
    let r; try { r = await fetch(C.url.replace(/\/$/, "") + path, { method: "POST", headers: { apikey: C.key, "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify(body) }); }
    catch (e) { throw fail("offline"); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw fail((j.error_code || j.code) === "email_address_not_authorized" ? "nomail" : r.status === 429 ? "slow" : r.status >= 500 ? "server" : r.status === 401 ? "signin" : "refused", j.msg || j.error_description || j.error);
    return j;
  };
  const claims = t => { try { return JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) { return {}; } };
  const keep = s => { const c = claims(s.access_token); if (!c.sub) throw fail("server"); set("spinup-auth", { at: s.access_token, rt: s.refresh_token, exp: c.exp * 1000, email: c.email, id: c.sub }); };
  const me = () => on ? get("spinup-auth", null) : null;
  const forget = () => { set("spinup-auth", null); set("spinup-owned", null); };
  const refresh = async stale => {      // one tab at a time: a refresh token works once
    const run = async () => {
      const a = me(); if (!a) return null; if (a.at !== stale) return a.at;
      try { keep(await post("/auth/v1/token?grant_type=refresh_token", { refresh_token: a.rt })); return me().at; }
      catch (e) { if (e.code === "refused" || e.code === "signin") { forget(); return null; } throw e; }
    };
    return navigator.locks ? navigator.locks.request("spinup-auth", run) : run();
  };
  const token = async () => { const a = me(); return !a ? null : a.exp - Date.now() > 60000 ? a.at : refresh(a.at); };
  const guests = () => get("spinup-guest", []).filter(g => Date.now() - g.t < DAY);
  const ask = async (extra = {}) => {
    const body = { sessions: guests().map(g => g.id), ...extra }; let t = await token(), r;
    try { r = await post("/functions/v1/access", body, t); }
    catch (e) { if (e.code !== "signin" || !t) throw e; t = await refresh(t); r = await post("/functions/v1/access", body, t); }
    set("spinup-owned", { products: r.products || [] }); return r;
  };
  return {
    on, me, ask,
    sendCode: email => post("/auth/v1/otp?redirect_to=" + encodeURIComponent(location.origin + location.pathname), { email, create_user: true }),
    verify: async (email, code) => keep(await post("/auth/v1/verify", { type: "email", email, token: code })),
    /* the owner only: the server refuses password sign-ins of anybody else */
    password: async (email, password) => keep(await post("/auth/v1/token?grant_type=password", { email, password })),
    /* back from the link in the email: the sign-in is in the address after # . Returns "ok", an error text, or null */
    fromLink() {
      const h = new URLSearchParams(location.hash.slice(1)); if (!h.has("access_token") && !h.has("error")) return null;
      history.replaceState(null, "", location.pathname);
      if (h.has("error")) return "This link has expired or was already used. Ask for a new code.";
      keep({ access_token: h.get("access_token"), refresh_token: h.get("refresh_token") }); return "ok";
    },
    async signOut() { const a = me(); forget(); set("spinup-guest", null); if (a) post("/auth/v1/logout?scope=local", {}, a.at).catch(() => {}); },
    /* just back from Stripe */
    async claim(id) { const r = await ask({ claim: id }); if (r.claimed && r.claimed.status === "paid") set("spinup-guest", [...guests().filter(g => g.id !== id), { id, t: Date.now() }]); return r; },
    /* a discount code: { code, percent, amount, min, only } or null when it does not exist or has ended */
    async promo(code) { const r = await post("/functions/v1/access", { promo: code }); if (!("promo" in r)) throw fail("server"); return r.promo; },
    /* full content of one guide, or null when it was not bought. Throws when offline. */
    async open(slug) {
      if (!on || (!me() && !guests().length)) return null;
      const { key } = await ask({ slug }); if (!key) return null;
      const r = await fetch("locked/" + slug + ".json"); if (!r.ok) throw fail("offline");
      const b = Uint8Array.from(atob((await r.json()).d), c => c.charCodeAt(0)), raw = Uint8Array.from(key.match(/../g), h => parseInt(h, 16));
      const k = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
      return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.subarray(0, 12) }, k, b.subarray(12))));
    },
    /* the little person in the top bar */
    button() {
      const a = document.createElement("a"), m = me(); a.className = "acct" + (m ? " in" : ""); a.href = "account.html";
      a.title = m ? "Your guides" : "Sign in"; a.setAttribute("aria-label", a.title);
      a.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></svg>'; return a;
    }
  };
})();
