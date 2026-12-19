/* Cloudflare Worker in front of the static site (dist/).
   1. fetch: any other address (the old workers.dev one, www.) moves permanently to https://spinup.quest, same path and query,
      so links already shared and Stripe's return links keep working. On spinup.quest it just serves the files.
      The wheel used to live at /business-wheel: that moves to / as well.
   2. scheduled, every four hours: one small database read through the "access" function, so the free Supabase project
      is not paused between sales. The made-up session id owns nothing. */
const HOST = "spinup.quest";
const ACCESS = "https://srmiyjbpswoyzaygdetw.supabase.co/functions/v1/access";
export default {
  fetch(req, env) {
    const u = new URL(req.url);
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
    if (!local && (u.hostname !== HOST || u.protocol !== "https:")) { u.hostname = HOST; u.protocol = "https:"; u.port = ""; return Response.redirect(u.toString(), 301); }
    if (/^\/(business-wheel|index)(\.html)?$/.test(u.pathname)) { u.pathname = "/"; return Response.redirect(u.toString(), 301); }   // one address for the home page
    return env.ASSETS.fetch(req);
  },
  async scheduled() {
    const r = await fetch(ACCESS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessions: ["cs_test_" + "0".repeat(24)] }) });
    console.log("database check", r.status);
    if (!r.ok) throw new Error("database check " + r.status);
  }
};
