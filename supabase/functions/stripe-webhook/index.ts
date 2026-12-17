import { shop } from "../_shared/live.ts";
Deno.serve((req) => shop.webhook(req));
