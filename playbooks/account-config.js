/* Supabase project for sign-in and purchases (steps in supabase/SETUP.md). Both values are public by design.
   url: "https://xxxx.supabase.co"   key: the PUBLISHABLE key ("sb_publishable_…"). Never put a secret key here. Empty = accounts and checkout closed.
   open: false = closed on the public site, still usable on localhost for tests. Set true once emails and Stripe work. */
const ACCOUNT_CONFIG = { url: "https://srmiyjbpswoyzaygdetw.supabase.co", key: "sb_publishable_3vNSBIJGT8yycKR2zbP5aw_e3dmKX_L", open: false };
