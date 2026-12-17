# Handover (17 December 2026)

Read `CLAUDE.md` first: it explains every file. The owner is Italian; the site is in English.
Goal of the owner: a finished site, ready to sell 64 guides ($9 each, $49 for all).

## Done
Wheel, guides, layouts (Classic, Bento), Supabase database with guide keys and both functions deployed, encrypted paid content, checkout page, accounts by emailed code, purchases recorded by Stripe webhook, refunds, terms and privacy page.

## Not done (in this order)
1. Stripe sandbox: the owner runs `node tools/connect-stripe.mjs --site http://localhost:4321` in a terminal and pastes their own test key. It creates the webhook, stores the secrets in Supabase and writes the 65 payment links. Until then both functions answer 500 because their Stripe secrets are missing, and the checkout is closed.
2. A real test purchase (`supabase/SETUP.md` step 7). So far Stripe was only simulated.
3. Supabase sign-in settings: site address, redirect addresses, email template, email sender (`supabase/SETUP.md` step 5).
4. Only the owner can: sign in to Supabase and Stripe, finish Stripe activation, fill `SELLER` in `data.js`, buy a domain, connect an email sender, have `playbooks/legal.html` checked, decide when to open sales (`open: true` in `playbooks/account-config.js`, then live links from `tools/connect-stripe.mjs`).
5. Three guides (Vibe-Coded Micro-SaaS, Chrome Extension Biz, Framer Template Store) still recommend Lemon Squeezy, which closed sign-ups and shuts down on 2027-03-31: replace it in `data.js` and `private/guide-content.js`.
6. Referral links: 63 of 76 tools have a program, none joined yet (`private/referral-kit.md`, `affiliates/TRACKER.md`). Marketing plan: `private/marketing.md`. Both exist only on the owner's Mac.
7. Nice to have: review of the AI-written guide texts, a wider check on phones.

## Do not
- Push to `main` without the owner's yes: a push publishes the site.
- Commit or paste anything from `private/` (paid text in clear, keys) or any `sk_`, `rk_`, `whsec_` or `sb_secret_` key. If you work from GitHub you do not have `private/`: do not run `build-locked.mjs`.
- Edit `playbooks/guide-content.js` or `playbooks/locked/`: they are generated.
- Change the look of the wheel or the size and spacing of its names: the owner asked to keep them.
- Bring back the Revolve or Editorial layouts, unlock codes, or a card form on the site.
- Invent reviews, buyer counts or countdowns.

## Check your work
`python3 -m http.server 4321`, then open `/business-wheel.html`, a guide (`/playbooks/guide.html?b=curated-newsletter`), checkout, account and legal, on desktop and at 375 px wide, with no console errors.
