/* Cloudflare Worker. The site itself is static (dist/); this only runs every four hours:
   one small database read through the "access" function, so the free Supabase project is not paused between sales.
   The made-up session id owns nothing. */
const ACCESS = "https://srmiyjbpswoyzaygdetw.supabase.co/functions/v1/access";
export default {
  fetch: () => new Response("Not found", { status: 404 }),
  async scheduled() {
    const r = await fetch(ACCESS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessions: ["cs_test_" + "0".repeat(24)] }) });
    console.log("database check", r.status);
    if (!r.ok) throw new Error("database check " + r.status);
  }
};
