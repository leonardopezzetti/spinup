# Handover (17 December 2026)

Read `CLAUDE.md` first: it explains every file. The owner is Italian; the site is in English.
Goal of the owner: a finished site, ready to sell 64 guides ($9 each, $49 for all).

## Done
Wheel, guides, layouts (Classic, Bento), Supabase database with guide keys and both functions deployed, encrypted paid content, checkout page, accounts by emailed code, purchases recorded by Stripe webhook, refunds, terms and privacy page.

## Not done (in this order)
1. Done on 2026-12-17: Stripe sandbox connected; a real sandbox purchase, webhook, saved purchase, opened guide and refund (guide closes again) all worked. Since the evening of 2026-12-17 the LIVE account is connected: `playbooks/checkout-links.js` holds live links and is committed, `SELLER` is filled, sales are open. Never commit it again with `"mode": "test"`: a sandbox run of `connect-stripe.mjs` also switches the server back to the sandbox. Close sales with `node tools/setup-stripe.mjs --off`. A real live purchase and refund were not tried yet.
2. Done on 2026-12-17: custom SMTP (a dedicated Gmail) is connected in Supabase and emailed codes arrive. The email is `supabase/templates/code.html`, pasted by hand into Supabase, Authentication, Emails ("Magic link or OTP" and "Confirm sign up", subject "Your Spinup code"): after editing the file, paste it again in both. The 8 boxes on the sign-in page are `playbooks/one-time-code.js` (from Bencho, MIT, ported from React); if the code length changes in Supabase, change `N` in `account.html`.
3. Supabase sign-in settings: site address, redirect addresses, email template, email sender (`supabase/SETUP.md` step 5).
4. Only the owner can: sign in to Supabase and Stripe, finish Stripe activation, fill `SELLER` in `data.js`, buy a domain, connect an email sender, have `playbooks/legal.html` checked, decide when to open sales (live links from `tools/connect-stripe.mjs`). Sign-in is already open on the public site (`open: true`), but until an email sender is connected codes reach only the Supabase project members.
5. Done on 2026-12-17: Lemon Squeezy (closing) replaced by Stripe or Gumroad in three guides.
6. Referral links: 63 of 76 tools have a program, none joined yet (`private/referral-kit.md`, `affiliates/TRACKER.md`). Marketing plan: `private/marketing.md`. Both exist only on the owner's Mac.
7. Nice to have: review of the AI-written guide texts, a wider check on phones.

## Hosting
Main address: https://spinup.quest/ (domain bought on Namecheap on 2026-12-17, DNS on Cloudflare, expires 2027-12-17 with auto-renew OFF: renew by hand). Served by the Cloudflare Worker `spinup`; `worker.js` moves the old https://spinup.itsaconceptofmindset.workers.dev and www. addresses to it with a 301: `wrangler.jsonc` builds and publishes `dist/` on each push to `main`; `worker.js` reads the database every four hours so the free Supabase project is not paused. GitHub Pages is still on as a copy: turn it off before sales open, its rules do not allow selling. Cloudflare drops `.html` from addresses.

## Search pages (2026-12-19)
`tools/build-seo.mjs` (run by `build-site.mjs`) writes `/ideas`, six collections (`HUBS`), one page per business, the generator `/random-business-idea-generator`, `llms.txt`, `sitemap.xml`, `robots.txt` and `404.html` into `dist/`. The home page targets "random business generator wheel", the generator page "random business idea generator": keep the two apart so they do not compete. `FACTS` are counted from `data.js`, never typed by hand. Text comes from `data.js` and the free part in `playbooks/guide-content.js`: never read `private/` there. The wheel is now the home page `/` (source: `business-wheel.html`, the build renames it; keep `<!--ld-->` and the empty `#grid`), and `/business-wheel` moves there with a 301. Change `UPDATED` only when content really changes. No invented ratings or reviews in the structured data.

## Owner sign-in
The owner signs in on the account page with "Owner sign-in" (email and password). The flag `spinup_owner` in the user's `app_metadata` makes the `access` function accept only the password for that user; everybody else can use only the emailed code or link. Never write the owner's email or password in this repository.

## Sponsors
"Feature your tool or video" on the wheel page opens `playbooks/partners.html`. The form adds a row to `partner_requests` (`supabase/migrations/20261217120000_partner_requests.sql`, run once in the Supabase SQL Editor). The owner reads requests in the Table Editor, answers by email, is paid outside the site, then the sponsor is added to `SPONSORS` in `data.js` with its first and last day: it shows in the wheel's guide sheet and after step 1 of the guide, always labelled "Sponsored", and disappears by itself. Never put a paid item among the recommended tools or `VIDEOS`, and never play a paid video inside the page (YouTube rules).

## Do not
- Push to `main` without the owner's yes: a push publishes the site.
- Commit or paste anything from `private/` (paid text in clear, keys) or any `sk_`, `rk_`, `whsec_` or `sb_secret_` key. If you work from GitHub you do not have `private/`: do not run `build-locked.mjs`.
- Edit `playbooks/guide-content.js` or `playbooks/locked/`: they are generated.
- Change the look of the wheel or the size and spacing of its names: the owner asked to keep them.
- Bring back the Revolve or Editorial layouts, unlock codes, or a card form on the site.
- Invent reviews, buyer counts or countdowns.

## Check your work
`python3 -m http.server 4321`, then open `/business-wheel.html`, a guide (`/playbooks/guide.html?b=curated-newsletter`), checkout, account and legal, on desktop and at 375 px wide, with no console errors.
