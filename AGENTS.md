# Handover (17 December 2026)

Read `CLAUDE.md` first: it explains every file. The owner is Italian; the site is in English.
Goal of the owner: a finished site, ready to sell 64 guides ($9 each, $49 for all).

## Done
Wheel, guides, layouts (Classic, Bento), Supabase database with guide keys and both functions deployed, encrypted paid content, checkout page, accounts by emailed code, purchases recorded by Stripe webhook, refunds, terms and privacy page.

## Not done (in this order)
1. Done on 2026-12-17: Stripe sandbox connected; a real sandbox purchase, webhook, saved purchase, opened guide and refund (guide closes again) all worked. `playbooks/checkout-links.js` now holds TEST links that return to localhost: do not commit it.
2. Sign-in with a real emailed code was never tried.
3. Supabase sign-in settings: site address, redirect addresses, email template, email sender (`supabase/SETUP.md` step 5).
4. Only the owner can: sign in to Supabase and Stripe, finish Stripe activation, fill `SELLER` in `data.js`, buy a domain, connect an email sender, have `playbooks/legal.html` checked, decide when to open sales (`open: true` in `playbooks/account-config.js`, then live links from `tools/connect-stripe.mjs`).
5. Done on 2026-12-17: Lemon Squeezy (closing) replaced by Stripe or Gumroad in three guides.
6. Referral links: 63 of 76 tools have a program, none joined yet (`private/referral-kit.md`, `affiliates/TRACKER.md`). Marketing plan: `private/marketing.md`. Both exist only on the owner's Mac.
7. Nice to have: review of the AI-written guide texts, a wider check on phones.

## Hosting
Main address: https://leonardopezzetti.github.io/spinup/business-wheel.html (GitHub Pages, owner's choice: it loads slightly faster). Copy: https://spinup.itsaconceptofmindset.workers.dev/ (Cloudflare Worker `spinup`, static files only): `wrangler.jsonc` builds and publishes `dist/` on each push to `main`; `worker.js` reads the database every four hours so the free Supabase project is not paused. GitHub Pages rules do not allow sites mainly made for selling: raise this with the owner before sales open. Cloudflare drops `.html` from addresses.

## Do not
- Push to `main` without the owner's yes: a push publishes the site.
- Commit or paste anything from `private/` (paid text in clear, keys) or any `sk_`, `rk_`, `whsec_` or `sb_secret_` key. If you work from GitHub you do not have `private/`: do not run `build-locked.mjs`.
- Edit `playbooks/guide-content.js` or `playbooks/locked/`: they are generated.
- Change the look of the wheel or the size and spacing of its names: the owner asked to keep them.
- Bring back the Revolve or Editorial layouts, unlock codes, or a card form on the site.
- Invent reviews, buyer counts or countdowns.

## Check your work
`python3 -m http.server 4321`, then open `/business-wheel.html`, a guide (`/playbooks/guide.html?b=curated-newsletter`), checkout, account and legal, on desktop and at 375 px wide, with no console errors.
