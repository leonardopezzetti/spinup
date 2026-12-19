# Spinup

A landing page with a 3D spinning wheel that picks a random social-media business, shows a step-by-step guide and the SaaS tools to build it. Monetised with affiliate links and (in progress) paid playbooks.

## Files
- `business-wheel.html` — the landing page (HTML + CSS + JS). Three.js r128 and Inter load from CDN.
- `tools/build-seo.mjs` — writes the search pages (`/ideas/...`), sitemap, robots and 404 into `dist/`; see AGENTS.md, Search pages.
- `data.js` — data shared by the wheel and the guide pages: `MY_REFERRAL_LINKS`, `T`, `PLAYBOOKS`, `LV`, `B`, `VIDEOS`, plus `slugOf`, `guideHref`, `videoQuery`, `ytSearch`.
- `playbooks/ai-content-for-brands.html` — sample paid playbook; copy it to make a new one (instructions in the comment at the top).
- `playbooks/guide.html` — generated detailed guide for every business without a hand-written playbook: `guide.html?b=<slug>` (add `&layout=…`). Renders `B` (steps, tools) + `VIDEOS` + `GUIDE`.
- `playbooks/guide-content.js` — `GUIDE`: written material for all 64 businesses (intro, 30-day plan, per step: why / 4 tasks / finish line / example / common mistake / AI prompt; 3 library prompts; 3 weekly metrics). About 590 KB, loaded by every guide page. Drafted by AI on 2026-11-27 and only spot-checked by a human reading two businesses: review before selling. `playbooks/content/part-*.json` are leftover drafting files, not loaded.
- `playbooks/partners.html` — page for software makers and YouTubers who want to be featured; sponsors live in `SPONSORS` in `data.js` (see AGENTS.md, Sponsors).
- `playbooks/legal.html` — terms, refunds, privacy; seller details from `SELLER` in `data.js`. Live payments stay closed until they are filled in.
- `playbooks/playbook.css`, `playbooks/playbook.js` — shared layout, print/PDF styles and behaviour for all playbooks.
- `playbooks/layouts.css` — the alternative layout (`bento`; `editorial` and `revolve` were removed at the owner's request), with its own print rules. Picked from the top-bar select, `?layout=`, or the last choice (localStorage). Owner has not chosen one yet; `classic` is the default.
- PDFs: no pre-rendered file is published (it would be readable by anyone); the PDF button prints the unlocked page.

## How the wheel page is organised (data in `data.js`, the rest in `business-wheel.html`)
- `MY_REFERRAL_LINKS` — paste referral URLs per tool key; falls back to the plain site URL.
- `T` — tools: key → [name, domain, blurb, has a public affiliate/referral program (1/0)]. Flags come from the research in `affiliates/` (see Open work).
- `LV` — the 4 levels and their colours.
- `B` — 64 businesses: [name, category, level, startup cost, time to first revenue, rough range, pitch, 5 steps, tool keys]. Figures are rough estimates.
- `PLAYBOOKS` — business name → hand-written playbook page. The guide sheet always shows a lock button "Detailed guide" (`.pbk`): it links to the playbook if listed here, else to `playbooks/guide.html?b=<slug>`.
- `initWheel()` — Three.js scene: wheel, pointer, red pull-lever, drag/fling, hover cards. The canvas is 140% of `.stage` so the lever is not clipped; pointer events are on `.stage`.
- `SFX` — sounds are synthesised with WebAudio (no audio files). Browsers block audio until the first click/tap/key: until then the nav button shows "off", sounds are dropped, and the first gesture (also on the button itself) turns them on. Hover sounds play once on entering an element, never while moving inside it.
- Icons: `favicon.ico` + `icons/`, drawn from the nav logo by `python3 tools/make-icons.py` (needs Pillow) and linked in every page. Google Search uses one favicon per hostname, taken from the root page, so on `leonardopezzetti.github.io/spinup/` it may not show: it needs an own domain.
- Cloud sky and liquid-metal button are hand-written WebGL shaders (`SKY`, `METAL`).

## Video picks (YouTube)
`VIDEOS` in `data.js`: business name → one `[videoId, title, channel]` per step. Pages show it in `<div class="yt" data-step="N">` (thumbnail, inline player over http, short link in the PDF). A step with no pick shows a YouTube search link built by `videoQuery`.
Selection rule used for the 2 businesses done so far (Curated Newsletter, AI Content for Brands): search per step, then prefer (1) title matches the step's task, (2) the tool's official channel for tool steps, (3) under ~18 months old for tool tutorials (UIs change), any age for strategy topics, (4) 5–25 minutes, (5) views as a tie-breaker only. Check every id with `https://www.youtube.com/oembed?url=…&format=json` before saving. All 64 businesses were filled on 2026-11-27 by 8 agents using `node tools/yt-search.mjs "<query>" recent|relevant` (owner's rule: most viewed of the last 4 months; for stable topics the most important channel) and loaded with `node tools/load-videos.mjs`, which checks every id (311 embeddable, 9 stored as link-only because the owner disabled embedding). Picks were judged by title, channel and views only: nobody watched them. `playbooks/content/videos-*.json` are the raw picks with views and age.

## Design direction
Apple / bencho.dev style SaaS look: light, glass panels over a cloud-sky background, Inter, springy micro-interactions, lots of interaction. References the owner gave: bencho.dev (interactions + sounds), 21st.dev liquid-metal button, originkit.dev cloud-sky, kokonutui.com. These are React libraries, so effects were recreated by hand in vanilla JS; none of their actual assets are used.

## Regenerate a playbook PDF after editing its page
```bash
cd playbooks && "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=6000 --print-to-pdf=ai-content-for-brands.pdf "file://$PWD/ai-content-for-brands.html"
```
Append `?layout=bento` to the URL to render another layout; for a generated guide use `guide.html?b=<slug>`.

## Open work
- Paid content is really locked (2026-12-17). Sources in clear are in `private/` (gitignored, NOT backed up by GitHub: keep a copy): `guide-content.js`, `ai-content-for-brands.html`, `keys.json` (one encryption key per guide). `node tools/build-locked.mjs` encrypts them into `playbooks/locked/`, writes the public free parts and `private/guide-keys.sql`; edit only the `private/` versions.
- Accounts (2026-12-17, not switched on yet): Supabase, steps in `supabase/SETUP.md` (Italian). `supabase/functions/stripe-webhook` records purchases by email in `purchases`; `supabase/functions/access` gives a guide's key only to its buyer (signed in by email code, or the browser that just paid for 24 hours). Both are thin wrappers around `functions/_shared/shop.js`. Every Stripe event and the return page re-read the checkout session from Stripe, so duplicates and order do not matter; a full refund removes access for good. Site side: `playbooks/account.js`, `account.html` (person icon in every top bar), `account-config.js` (empty, or `open: false` on the public site = accounts and checkout closed). No password sign-in on purpose: only an emailed code or link proves the address. Unlock codes no longer exist. Help a buyer: `node tools/build-locked.mjs grant <email> <slug|all>`.
- The public git history was replaced on 2026-12-17 because it held the guides in clear. The old one is saved in `private/old-repo-2026-12-17.bundle`: never push it.
- Checkout: every unlock button opens `playbooks/checkout.html?b=<slug>&plan=single|bundle`, then a glass sheet (wallets, card, decorative liquid 3D card) that leads to Stripe's hosted page; no card field exists on the site. Provider: Stripe Payment Links with Managed Payments (Stripe is merchant of record and handles VAT; Italy supported, docs read 2026-12-17). `node tools/setup-stripe.mjs` (owner runs it with their key) creates 65 links (buyers return to `playbooks/account.html?session_id=…`) and writes `playbooks/checkout-links.js`; until then the sheet says payments are not open. Run it again after changing `PRICE` or the site address (`--site`). `OFFER` in `data.js` is a launch price with a real end date (empty = off, current state): the tool must be run again the day it ends, else the checkout closes itself because prices differ. Keep it truthful: no countdown that resets, no invented stock, viewers or buyer counts, no crossed-out price that never applied. Discount codes (2026-12-17): made by the owner in Stripe (steps in `supabase/SETUP.md`), never listed in the repo. The checkout asks the `access` function (`{promo}`), which reads the code from Stripe, only to show the right total; Stripe checks it again (`prefilled_promo_code`, links have `allow_promotion_codes`). Share link: `checkout?plan=bundle&code=CODE`. Letters and numbers only. Tested in the sandbox: $10 off the bundle paid by card, and a 100% code without a card.
- Own video-lesson placeholders were removed (owner's request, 2026-11-27); guides show only the YouTube pick per step.
- Only 1 of 64 businesses has a hand-written playbook (sample copy); the other 63 use the generated guide with `GUIDE` material. Examples are labelled "illustrative".
- PDF pages are full-bleed (`@page{margin:0}`); top band and top/bottom gaps repeat via a CSS table on `.wrap` (see the comment above `@page` in `playbook.css`). Do not go back to page margins: the page tint does not paint into them in headless Chrome.
- AI prompt blocks have "Open in Claude / ChatGPT" links that pre-fill the prompt with `?q=`; not click-tested.
- Affiliates: all 76 tools were researched on 2026-11-27 (`affiliates/research-*.json`, 65 checked on official pages). `node tools/build-affiliates.mjs` rebuilds `affiliates/TRACKER.md` (priority list, grouped by platform), sets the program flag in `T`, and rewrites `MY_REFERRAL_LINKS` as a to-do list. No links pasted yet: the owner must apply (needs their identity, payout details and acceptance of each program's terms). The "Affiliate" badge on the wheel now shows only for tools that have a link in `MY_REFERRAL_LINKS`. Strategy: direct programs, most-used tools first, no aggregator.
- Lemon Squeezy closed sign-ups in November 2026 and shuts down on 2027-03-31: not an option.
- Mobile layout and audio were only lightly checked.
- Other monetisation ideas discussed, not started: sponsored slices / featured tools, a paid "30-day launch" community, an email gate on "Copy plan".

## Publish
Main address since 2026-12-17: https://spinup.quest/ (Cloudflare Worker `spinup`, built from `main` with `wrangler.jsonc`; the old https://spinup.itsaconceptofmindset.workers.dev/ redirects there). Still online as a copy, on GitHub Pages: https://leonardopezzetti.github.io/spinup/ (public repo `leonardopezzetti/spinup`, branch `main`, served from the repo root, so a push to `main` updates the site; root `index.html` opens the wheel). `dist/` is not used by Pages. `node tools/build-site.mjs` copies only what visitors need into `dist/` (11 files, about 1.7 MB) with an `index.html` that opens the wheel; upload that folder to any static host.

## Preview
`.claude/launch.json` has a `spinup` static server on port 4321. Open `/business-wheel.html`.
