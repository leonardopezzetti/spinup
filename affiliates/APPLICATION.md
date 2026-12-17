# Affiliate applications: ready-to-paste answers

Fill the three blanks once, then paste. Every form asks roughly the same five things.
Keep the answers true: programs check the site, and a wrong traffic number is the usual reason for a later ban.

## Fill these in first

- **SITE URL:** `https://________`  (the public address of Spinup; applications are rejected without a live site)
- **MONTHLY VISITORS:** `________`  (write the real number, or "new site, launching this month")
- **SOCIAL ACCOUNTS (optional):** `________`

## The answers

**Website / primary platform**
> [SITE URL]

**Describe your website or audience** (short)
> Spinup helps people start a social-media business. A spinning wheel picks one of 64 business ideas and shows a step-by-step guide, a video for each step and the tools needed to build it. Visitors are beginners and side-hustlers looking for a first online income.

**How will you promote us?**
> Your product is listed as a recommended tool inside the step-by-step guides where it is actually used, on the idea page, in the detailed guide and in its printable PDF. Each mention links to your site with my partner link. No paid search, no coupon or cashback pages, no email I did not collect myself.

**Why are you a good fit?**
> Readers arrive at your product at the exact step where they need it, with instructions on what to do with it, so they sign up with intent. [TOOL] appears in [N] of the 64 guides.

(Take N from the "Guides" column in `TRACKER.md`: for example Kit 8, ElevenLabs 11, ManyChat 6, CapCut 16.)

**Traffic sources**
> Organic social (short videos showing the wheel), search, and direct visits.

**Monthly traffic**
> [MONTHLY VISITORS]

**Do you disclose affiliate links?**
> Yes. The site states that tool links may be referral links, and tools with a partner link are labelled "Affiliate".

## Order

1. **PartnerStack** (one account, then apply brand by brand): Kit, ElevenLabs, ManyChat, Descript, Riverside, then the rest of the PartnerStack table in `TRACKER.md`.
2. **Impact** (one account, then apply under Brands): CapCut, Shopify, InVideo AI. Leave Semrush until the site has about 1,000 monthly visitors: it asks for that.
3. **Brand-by-brand programs**: Higgsfield, Metricool, Stan Store, Make, GoHighLevel.

## While you sign up

- Use one business email for every program, and the same payout details.
- Each platform will ask for tax and payout information. Enter those yourself.
- When a program approves you, copy your link and paste it into `MY_REFERRAL_LINKS` in `data.js` (remove the `//` on that tool's line). For PartnerStack programs, `node tools/connect-partnerstack.mjs` does it for you: it asks for your Partner API key (never saved) and adds the links of every approved program.
- Read each program's rules on paid ads and brand keywords before running any ad.
