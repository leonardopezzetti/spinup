import Stripe from "npm:stripe@23.3.0";
import { createShop, dbCaller, userReader } from "./shop.js";

const need = (n: string) => { const v = Deno.env.get(n); if (!v) throw new Error("Missing secret " + n); return v; };
const url = need("SUPABASE_URL");
const named = Deno.env.get("SUPABASE_SECRET_KEYS");   // {"default":"sb_secret_…"}; older projects only have the service_role key
const admin = (named && JSON.parse(named).default) || need("SUPABASE_SERVICE_ROLE_KEY");
const key = need("STRIPE_SECRET_KEY");

export const shop = createShop({
  stripe: new Stripe(key, { apiVersion: "2026-11-18.endive" as any, httpClient: Stripe.createFetchHttpClient() }),
  cryptoProvider: Stripe.createSubtleCryptoProvider(),
  webhookSecret: need("STRIPE_WEBHOOK_SECRET"),
  live: key.includes("_live_"),
  db: dbCaller(url, admin),
  getUser: userReader(url, admin),
});
