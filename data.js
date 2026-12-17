/* Spinup data — shared by business-wheel.html and playbooks/*.html */
/* =====================================================================
   YOUR REFERRAL LINKS — paste your own affiliate URL next to a tool key
   and every link to that tool on the page will use it.
   e.g.  higgsfield: "https://higgsfield.ai/?ref=YOURCODE",
   ===================================================================== */
const MY_REFERRAL_LINKS = {
  // To do, most-used tools first (see affiliates/TRACKER.md). Remove the leading // and paste your link.
  // capcut: "",   // CapCut · 16 guides · Up to 35% recurring commission · http://app.impact.com/campaign-campaign-info-v2/CapCut-Affiliate-Program.brand
  // higgsfield: "",   // Higgsfield · 13 guides · Up to 25% of the plan price for up to 12 months; tiered by lifetime re · https://higgsfield.ai/affiliate
  // elevenlabs: "",   // ElevenLabs · 11 guides · up to 22% commission over 12 months from qualifying subscriptions · https://elevenlabs.io/app/home?affiliate=true
  // kit: "",   // Kit · 8 guides · 50% commission on each referral's first 12 months; plus 10% recurring  · https://dash.partnerstack.com/application?company=kit&group=kitaffiliates
  // metricool: "",   // Metricool · 7 guides · 25% of subscriptions up to $100 per user (Associate tier); 50% up to $ · https://app.metricool.com/affiliation
  // manychat: "",   // ManyChat · 6 guides · Recurring 30% on paid signups (Tier 1), 40% after 30 sales, 50% after  · https://market.partnerstack.com/page/manychat
  // stan: "",   // Stan Store · 6 guides · 20% recurring commission for as long as the referred creator stays sub · https://help.stan.store/article/89-referral-program-overview
  // descript: "",   // Descript · 5 guides · $25 commission for each new Descript subscriber that you refer · https://descriptinc.partnerstack.com/?group=affiliates
  // make: "",   // Make · 5 guides · 35% commission on subscription payments for 12 months (extra operation · https://www.make.com/en/affiliate
  // fiverr: "",   // Fiverr · 4 guides · Marketplace: 25% of first-time buyer's order plus 10% revenue share on · https://www.fiverr.com/affiliates/signup
  // gohighlevel: "",   // GoHighLevel · 4 guides · 40% recurring commissions for the life of any active account you sign  · https://affiliate.gohighlevel.com/
  // opusclip: "",   // OpusClip · 4 guides · 25% recurring commission through the first year of each new subscriber · https://clip.opus.pro/affiliate/i4nfsl
  // riverside: "",   // Riverside · 4 guides · up to 20% revenue for every subscription (up to $85+ per sale) · https://riverside.partnerstack.com/?group=applicants
  // shopify: "",   // Shopify · 4 guides · Up to $150 USD per qualified referral: $150 for merchants in US, Canad · https://www.shopify.com/affiliates
  // submagic: "",   // Submagic · 4 guides · 30% recurring commission for every new customer you refer, for a lifet · https://affiliate.submagic.co/
  // typefully: "",   // Typefully · 4 guides · 20% recurring commission · https://affiliates.typefully.com/signup
  // vidiq: "",   // vidIQ · 4 guides · 15% (0-10 sales), 20% (11-50 sales), 25% (51+ sales) of net receipts · https://vidiq.com/affiliate-signup/
  // arcads: "",   // Arcads · 3 guides · 25% per transaction for the initial 12 months the referred customer ke · https://arcads.getrewardful.com/signup
  // beehiiv: "",   // beehiiv · 3 guides · Up to 60% of revenue from your referrals for a full year (Bronze 50%,  · https://app.beehiiv.com/partner_program
  // circle: "",   // Circle · 3 guides · 30% recurring on Standard plans (Pro, Business, Scale) and on transact · https://dash.partnerstack.com/application?company=circleco&group=affiliatesrecurring
  // etsy: "",   // Etsy · 3 guides · rate not stated · https://www.etsy.com/affiliates/join
  // framer: "",   // Framer · 3 guides · 50% of subscription payments for the first 12 months · https://www.framer.com/community/?settings=open&settingsTab=links
  // gamma: "",   // Gamma · 3 guides · Earn 25% for the customer's first year · https://gammaapp.partnerstack.com/?group=affiliates
  // instantly: "",   // Instantly · 3 guides · Tiered recurring monthly: Silver 20%; Gold 30% from the 51st referral; · https://dash.partnerstack.com/application?company=instantly&group=affiliatesprogram
  // kajabi: "",   // Kajabi · 3 guides · Starter (1-4 active referrals): one-time bounty of 100% of the referra · https://app.kajabi.com/admin/kajabi_partner_signup
  // rewardful: "",   // Rewardful · 3 guides · 25% commission on all payments within the first 12 months · https://friends.rewardful.com/signup
  // webflow: "",   // Webflow · 3 guides · 50% revenue share on a new customer's first subscription for up to 12  · https://webflow.com/solutions/affiliates
  // whop: "",   // Whop · 3 guides · 30% of the revenue Whop earns from businesses you refer, plus 1% of th · https://whop.com/partners
  // airtable: "",   // Airtable · 2 guides · $10 in credit for every person you refer to Airtable · https://airtable.com/account/credits
  // fanvue: "",   // Fanvue · 2 guides · 5% of the Referred Creator's Qualifying Revenue (after platform fees)  · apply link not found
  // hostinger: "",   // Hostinger · 2 guides · up to 40% revenue share for Web Hosting, Reach and Website Builder pac · https://affiliates.hostinger.com/signup
  // invideo: "",   // InVideo AI · 2 guides · Up to 50% on monthly plans and 25% on annual plans, first billing cycl · https://invideo.io/make/affiliate-program/
  // later: "",   // Later · 2 guides · 20% commission for every sale for up to 1 year; 25% at 10+ paid custom · https://market.partnerstack.com/page/later
  // n8n: "",   // n8n · 2 guides · 30% on all your referrals for 12 months (net earnings on n8n Cloud sub · https://dash.partnerstack.com/application?company=n8n&group=affiliates2025
  // runway: "",   // Runway · 2 guides · $15 for each new subscriber who buys a paid Runway plan with your code · https://runway.com/rewards#apply
  // semrush: "",   // Semrush · 2 guides · $100-$300 per sale depending on toolkit at the Basic tier (up to $350- · http://app.impact.com/campaign-campaign-info-v2/Semrush.brand?io=DP3hjNntyIpHsEPndkNbE2O5yH9ju8feMzfbzqahAju%2BmiWuC0MVbq7eXPb9iTc0
  // skool: "",   // Skool · 2 guides · 40% of monthly recurring revenue, for life (e.g. $39/month per referre · https://www.skool.com/affiliate-program
  // tella: "",   // Tella · 2 guides · 30% of whatever the referred user spends, on every monthly or yearly r · https://partners.dub.co/tella
  // upwork: "",   // Upwork · 2 guides · 70% of the first contract spend from new clients; page headline says u · https://dash.partnerstack.com/application?company=upwork&group=affiliates
  // apollo: "",   // Apollo · 1 guides · Up to 20% per paid referral: 15% on monthly plans, 20% on annual plans · https://dash.partnerstack.com/application?company=apollo&group=referrers&gref=page
  // autods: "",   // AutoDS · 1 guides · 20% of each referred user's monthly subscription for up to 3 months fr · https://platform.autods.com/register-affiliate
  // beacons: "",   // Beacons · 1 guides · 25% profit share every month from the creators you refer · https://account.beacons.ai/account/home/referrals
  // bubble: "",   // Bubble · 1 guides · rate not stated · http://app.impact.com/campaign-campaign-info-v2/Bubble.brand?io=tHxT0ytICDvlJl977G82JTXW5lPxoUbfjFuGcYEIFhkwktnAGcf%2BHYY9k5G7KxVL
  // clay: "",   // Clay · 1 guides · 3,000 Clay credits each for you and the referred user once they activa · https://university.clay.com/docs/referrals
  // creatify: "",   // Creatify · 1 guides · 25% recurring commission through the first year of each new subscriber · https://forms.gle/jTEsLpRGJBHg8Q5G8
  // freepik: "",   // Freepik · 1 guides · 10% of the first subscription of everyone who buys through your link ( · https://www.magnific.com/affiliates
  // heygen: "",   // HeyGen · 1 guides · Up to 30%: 20% base (<100 conversions), 25% (100-299), 30% (300+), rec · https://form.typeform.com/to/xsSoW0GO
  // lovable: "",   // Lovable · 1 guides · Earn up to $100 for each first-time subscriber you refer · https://app.impact.com/campaign-campaign-info-v2/Lovable-Labs.brand
  // namecheap: "",   // Namecheap · 1 guides · Domains 20%, hosting packages 35%, SSL 35%, Private Email 20%, Premium · https://member.impactradius.com/campaign-mediapartner-signup/Namecheap.brand?execution=e1s1
  // printful: "",   // Printful · 1 guides · 10% of the product price (after discounts) on referred customers' orde · https://www.printful.com/auth/register?lsProfile=b2bAffiliate
  // replit: "",   // Replit · 1 guides · $20 in Replit credits for you and for the friend, for every new paying · https://replit.com/refer
  // retell: "",   // Retell AI · 1 guides · 15% of every referral's revenue for 12 months · https://partners.dub.co/retell/apply
  // smartlead: "",   // Smartlead · 1 guides · up to 35% recurring monthly commissions for life: 15% base, 20% Bronze · https://smartproducts.getrewardful.com/signup?campaign=smartlead
  // softr: "",   // Softr · 1 guides · 25% commission on all your referrals for 12 months · https://market.partnerstack.com/page/softrplatformsgmbh
  // streamlabs: "",   // Streamlabs · 1 guides · $10 per monthly subscription and $20 per annual subscription, after th · https://app.impact.com/campaign-campaign-info-v2/Streamlabs.brand
  // surfer: "",   // Surfer · 1 guides · On the referral's first payment only: Tier 1 (0-10 referrals) 75% CPA  · https://surferseo.partnerstack.com/?group=tier1starter
  // synthesia: "",   // Synthesia · 1 guides · 25% of the net amount of payments from qualified customers on Starter  · https://share.hsforms.com/1y8Uy9y0RRvWwomvWwK01Tg4x8k3
  // systeme: "",   // Systeme.io · 1 guides · 60% on every sale, lifetime recurring · https://systeme.io/register
  // tally: "",   // Tally · 1 guides · 20% of the referred user's monthly or yearly payments, capped at $150  · https://tally.so/help/affiliate-program
  // taplio: "",   // Taplio · 1 guides · 30% commission for a full year on every Taplio subscription (Starter,  · https://affiliates.taplio.com/signup
  // teachable: "",   // Teachable · 1 guides · 30% recurring commission for one year on each sale you refer · https://teachableinc.partnerstack.com/?group=30oneyear
  // vapi: "",   // Vapi · 1 guides · Earn 15% for every paid referral · https://affiliates.vapi.ai/
  // zendrop: "",   // Zendrop · 1 guides · $25 USD for every signup through your affiliate link · https://app.impact.com/campaign-promo-signup/Zendrop-Partner-Program.brand
};

/* ---------- tools: key: [name, domain, what it is for, has affiliate/partner program] ---------- */
const T = {
higgsfield:["Higgsfield","higgsfield.ai","Cinematic AI video and image generation with camera-motion presets",1],
capcut:["CapCut","capcut.com","Fast short-form editor with templates and auto-captions",1],
elevenlabs:["ElevenLabs","elevenlabs.io","Realistic AI voices, dubbing and voice cloning",1],
heygen:["HeyGen","heygen.com","AI avatar videos and translated talking heads",1],
synthesia:["Synthesia","synthesia.io","Studio-quality AI presenter videos",1],
arcads:["Arcads","arcads.ai","AI actors for UGC-style video ads",1],
creatify:["Creatify","creatify.ai","Turns a product URL into AI video ads",1],
runway:["Runway","runwayml.com","Generative video and VFX tools",1],
leonardo:["Leonardo.Ai","leonardo.ai","AI image generation with consistent styles",0],
freepik:["Freepik","freepik.com","Stock assets plus an AI image and video suite",1],
suno:["Suno","suno.com","Generates full songs from a text prompt",0],
canva:["Canva","canva.com","Carousels, thumbnails and brand kits",0],
opusclip:["OpusClip","opus.pro","Auto-cuts long videos into short clips",1],
submagic:["Submagic","submagic.co","Animated captions, b-roll and zooms in one click",1],
descript:["Descript","descript.com","Edit video and podcasts like a text document",1],
riverside:["Riverside","riverside.fm","Studio-quality remote recording",1],
invideo:["InVideo AI","invideo.io","Prompt-to-video for faceless channels",1],
tella:["Tella","tella.tv","Polished screen recordings for courses and demos",1],
vidiq:["vidIQ","vidiq.com","YouTube keyword research and channel analytics",1],
tubebuddy:["TubeBuddy","tubebuddy.com","YouTube A/B testing and SEO toolkit",0],
metricool:["Metricool","metricool.com","Schedule and analyse every social channel",1],
later:["Later","later.com","Visual social scheduler and link-in-bio",1],
typefully:["Typefully","typefully.com","Write and schedule X, Threads and LinkedIn posts",1],
taplio:["Taplio","taplio.com","LinkedIn content, scheduling and analytics",1],
manychat:["ManyChat","manychat.com","Instagram and TikTok DM automation",1],
beacons:["Beacons","beacons.ai","Link-in-bio, media kit and creator store",1],
stan:["Stan Store","stan.store","One-link creator storefront for digital products",1],
gumroad:["Gumroad","gumroad.com","Sell digital products with zero setup",0],
stripe:["Stripe","stripe.com","Online payments and subscriptions",0],
whop:["Whop","whop.com","Marketplace for communities, clipping and digital products",1],
skool:["Skool","skool.com","Community, courses and leaderboard in one place",1],
circle:["Circle","circle.so","Branded community platform for cohorts and memberships",1],
kajabi:["Kajabi","kajabi.com","All-in-one courses, funnels and email",1],
teachable:["Teachable","teachable.com","Simple course hosting and checkout",1],
beehiiv:["beehiiv","beehiiv.com","Newsletter platform with ad network and referrals",1],
kit:["Kit","kit.com","Email marketing built for creators",1],
klaviyo:["Klaviyo","klaviyo.com","E-commerce email and SMS flows",0],
shopify:["Shopify","shopify.com","The default e-commerce storefront",1],
printful:["Printful","printful.com","Print-on-demand fulfilment worldwide",1],
etsy:["Etsy","etsy.com","Marketplace with built-in buyer traffic",1],
kdp:["Amazon KDP","kdp.amazon.com","Self-publish books, printed on demand",0],
tiktokshop:["TikTok Shop","shop.tiktok.com","Sell and earn commission inside TikTok",0],
zendrop:["Zendrop","zendrop.com","Dropshipping suppliers with fast shipping",1],
autods:["AutoDS","autods.com","Automated product import and order fulfilment",1],
framer:["Framer","framer.com","Design and publish sites visually",1],
webflow:["Webflow","webflow.com","Pro no-code site builder with CMS",1],
hostinger:["Hostinger","hostinger.com","Affordable, fast WordPress hosting",1],
namecheap:["Namecheap","namecheap.com","Domains at fair prices",1],
semrush:["Semrush","semrush.com","Keyword and competitor research",1],
surfer:["Surfer","surferseo.com","On-page SEO content optimiser",1],
gamma:["Gamma","gamma.app","AI decks, docs and one-pagers",1],
notion:["Notion","notion.com","Docs, client portals and templates",0],
airtable:["Airtable","airtable.com","Flexible database for ops and content",1],
softr:["Softr","softr.io","Build portals and apps on top of your data",1],
bubble:["Bubble","bubble.io","Full-stack no-code web apps",1],
lovable:["Lovable","lovable.dev","Prompt-to-app builder for MVPs",1],
cursor:["Cursor","cursor.com","AI code editor for shipping fast",0],
replit:["Replit","replit.com","Build and deploy apps in the browser",1],
claude:["Claude","claude.ai","AI for writing, research and agents",0],
make:["Make","make.com","Visual automation across thousands of apps",1],
n8n:["n8n","n8n.io","Self-hostable workflow and AI-agent automation",1],
gohighlevel:["GoHighLevel","gohighlevel.com","White-label CRM, funnels and automations",1],
instantly:["Instantly","instantly.ai","Cold email at scale with inbox warm-up",1],
smartlead:["Smartlead","smartlead.ai","Multi-inbox cold outreach",1],
apollo:["Apollo","apollo.io","B2B contact database and sequencing",1],
clay:["Clay","clay.com","Lead enrichment and personalisation at scale",1],
vapi:["Vapi","vapi.ai","Build AI voice agents for phone calls",1],
retell:["Retell AI","retellai.com","Voice AI agents for call operations",1],
voiceflow:["Voiceflow","voiceflow.com","Design and deploy AI chat agents",0],
fanvue:["Fanvue","fanvue.com","Subscription platform that allows AI creators",1],
fiverr:["Fiverr","fiverr.com","Freelance marketplace to land first clients",1],
upwork:["Upwork","upwork.com","Freelance marketplace for larger contracts",1],
rewardful:["Rewardful","rewardful.com","Launch your own affiliate program",1],
streamlabs:["Streamlabs","streamlabs.com","Livestream overlays, alerts and multistream",1],
tally:["Tally","tally.so","Free, clean forms for intake and orders",1],
systeme:["Systeme.io","systeme.io","Free funnels, email and checkout",1]
};

/* ---------- paid playbooks: business name -> page (add one line per finished playbook) ---------- */
const PLAYBOOKS={"AI Content for Brands":"playbooks/ai-content-for-brands.html"};

/* ---------- levels ---------- */
const LV=[["Beginner","#34c759"],["Intermediate","#0a84ff"],["Advanced","#ff9f0a"],["Expert","#ff375f"]];

/* ---------- businesses: [name, category, level, startup cost, time to first revenue, rough range, pitch, steps, tools] ---------- */
let B=[
["AI Content for Brands","AI Agency",1,"$50–150","2–4 weeks","$2k–10k/mo","Produce scroll-stopping AI video and image content for brands that cannot keep up with daily posting.",
["Pick one niche (skincare, fitness, restaurants) and save the 20 best-performing brand posts in it.","Make 6 spec pieces: generate cinematic product shots and clips in Higgsfield, add voiceover with ElevenLabs.","Cut to 9:16 with captions in CapCut and package everything into a one-page portfolio in Canva.","DM 20 brands a day with a free custom sample made from their own product photos.","Sell a monthly retainer (for example 12 videos + 20 images), then schedule and report with Metricool."],
["higgsfield","elevenlabs","capcut","canva","metricool"]],
["AI UGC Ad Studio","AI Agency",1,"$100–200","2–3 weeks","$3k–12k/mo","Sell UGC-style video ads made with AI actors to e-commerce brands that test dozens of creatives a week.",
["Study winning ads in the TikTok and Meta ad libraries and note the hooks that repeat.","Write 10 hook-first scripts for one product category.","Generate actor videos in Arcads or Creatify and add product b-roll from Higgsfield.","Edit three variants per script in CapCut so the brand can A/B test.","Pitch Shopify stores with a pack price (10 ads) and upsell a monthly testing retainer."],
["arcads","creatify","higgsfield","capcut"]],
["Faceless Shorts Channel","Content",0,"$0–40","4–8 weeks","$300–5k/mo","Run a faceless short-form channel in a niche you like and earn from platform payouts, affiliates and sponsors.",
["Choose a niche with proven demand (history facts, money tips, scary stories) and a repeatable format.","Script 30 videos in one sitting using a single hook formula.","Voice with ElevenLabs, assemble visuals and captions in CapCut.","Post 1–2 per day on TikTok, Reels and Shorts; use vidIQ to find titles that already rank.","Once a format hits, add an affiliate link in bio and apply to creator payout programs."],
["capcut","elevenlabs","vidiq","submagic"]],
["Clipping for Creators","Service",0,"$0–30","1–2 weeks","$500–4k/mo","Turn streamers and podcasters long videos into short clips and get paid per view or per clip.",
["Join clipping campaigns on Whop to find creators already paying per thousand views.","Pull the best moments automatically with OpusClip, then tighten the hook by hand.","Add animated captions and zooms with Submagic.","Post across several themed accounts to multiply reach.","Use your results to pitch creators directly for a fixed monthly clipping retainer."],
["whop","opusclip","submagic","capcut"]],
["Digital Templates Shop","Digital Product",0,"$0–20","2–4 weeks","$200–4k/mo","Design a template once (planner, tracker, content calendar) and sell it forever.",
["Find a painful workflow in a niche you know: budgeting, job hunting, content planning.","Build the template in Notion or Canva and make it look great in screenshots.","List it on Gumroad or Stan Store with a clear before/after promise.","Post short demos of the template in use every day on TikTok and Reels.","Bundle three templates and raise the price once you have reviews."],
["notion","canva","gumroad","stan"]],
["Print-on-Demand Merch","E-commerce",0,"$0–50","3–6 weeks","$200–5k/mo","Sell niche designs on shirts, mugs and posters with zero inventory.",
["Pick a passionate micro-niche (pickleball moms, night-shift nurses) rather than general humour.","Create 20 designs in Canva or Leonardo.Ai; text-led designs sell best.","Connect Printful to an Etsy shop and publish with keyword-rich titles.","Film quick mockup videos and post them where the niche hangs out.","Double down on the two designs that sell and expand them to more products."],
["printful","canva","leonardo","etsy"]],
["UGC Creator for Brands","Creator",0,"$0–50","2–4 weeks","$500–6k/mo","Get paid to film authentic product videos for brands. No audience required.",
["Film 5 sample videos with products you already own: unboxing, testimonial, how-to.","Build a simple portfolio page in Canva or Beacons with rates.","Edit tight, captioned clips in CapCut.","Pitch 15 brands daily by email and apply to briefs on Fiverr.","Raise rates after ten deliveries and offer monthly bundles with usage rights."],
["capcut","canva","beacons","fiverr"]],
["Niche Theme Page","Content",0,"$0–30","4–10 weeks","$300–5k/mo","Grow a themed Instagram or TikTok page and monetise with shoutouts, affiliates and a small digital product.",
["Pick a niche with buyers, not just viewers: luxury watches, home gym, study motivation.","Design a recognisable post template in Canva and batch a month of content.","Schedule daily posts with Metricool and review what gets saved and shared.","Set up ManyChat so a comment keyword sends your link by DM.","Sell shoutouts and add a low-ticket product on Stan Store at 10k followers."],
["canva","metricool","manychat","stan"]],
["TikTok Shop Affiliate","Affiliate",0,"$0–50","1–3 weeks","$300–8k/mo","Make short videos about TikTok Shop products and earn commission on every sale.",
["Open a TikTok Shop affiliate account and request free samples of trending products.","Model the top three videos for each product: same hook, your own angle.","Film and edit in CapCut; add captions with Submagic.","Post three to five videos a day and track which products convert.","Reinvest in the winners and negotiate higher commission directly with sellers."],
["tiktokshop","capcut","submagic","metricool"]],
["Carousel Design Service","Service",0,"$0–20","1–3 weeks","$500–4k/mo","Design swipeable carousels for coaches and founders who have ideas but no time.",
["Redesign five viral carousels in your own style to build a portfolio.","Create reusable carousel systems in Canva so each new one takes 20 minutes.","Draft outlines fast with Gamma, then polish the visuals.","Send prospects a free carousel made from one of their own posts.","Sell packs of 12 per month and schedule for them with Later as an upsell."],
["canva","gamma","later","fiverr"]],
["AI Art & Wallpaper Shop","Digital Product",0,"$10–40","2–5 weeks","$100–3k/mo","Sell AI-made wall art, phone wallpapers and printable posters as instant downloads.",
["Choose one aesthetic and stick to it: Japandi, retro travel, dark academia.","Generate cohesive sets in Leonardo.Ai and upscale them for print.","Create room mockups in Canva so listings look premium.","List bundles on Etsy and Gumroad with long-tail keywords.","Post aesthetic slideshows on Pinterest and TikTok that link to the shop."],
["leonardo","canva","etsy","gumroad"]],
["Curated Newsletter","Media",0,"$0–40","6–12 weeks","$300–6k/mo","Send a short weekly email that saves a specific audience hours of scrolling.",
["Pick an audience and a promise, such as five AI tools for marketers every Tuesday.","Set up beehiiv with a landing page and a welcome email.","Use Claude to summarise sources, then rewrite in your own voice.","Grow by posting each issue as a thread with Typefully and cross-promoting with similar newsletters.","Turn on the ad network and sell your first sponsor slot at 1,000 subscribers."],
["beehiiv","claude","typefully","canva"]],
["Pinterest Affiliate Pins","Affiliate",0,"$0–40","6–12 weeks","$200–4k/mo","Design pins that rank in Pinterest search and send buyers to affiliate products.",
["Pick an evergreen niche where people plan purchases: home decor, weddings, gardening.","Join two or three affiliate programs that fit it.","Design 10 fresh pins a day in Canva with keyword-rich titles.","Send traffic to a simple blog on Hostinger so you own the audience.","Capture emails with Kit and send a weekly round-up of your best finds."],
["canva","hostinger","kit","metricool"]],
["Low-Content Books","Publishing",0,"$0–30","4–8 weeks","$100–3k/mo","Publish journals, planners and puzzle books on Amazon, printed on demand.",
["Research niches with demand and thin competition, like a fishing log or ADHD planner.","Design interiors and covers in Canva using the KDP size templates.","Publish on Amazon KDP with seven well-researched keywords.","Show the book in use with short videos to drive the first sales and reviews.","Build a series: ten related books lift each other in search."],
["kdp","canva","claude"]],
["Etsy Printables","Digital Product",0,"$0–30","2–6 weeks","$200–4k/mo","Sell printable planners, party games and wall quotes that customers download instantly.",
["Search Etsy for printables with many recent sales and few polished competitors.","Design a better version in Canva in several sizes.","Write listings around buyer phrases and add a video preview.","Offer a discount code by email through Kit to earn repeat buyers.","Release seasonal products eight weeks before each holiday."],
["etsy","canva","kit"]],
["AI Kids Story Channel","Content",0,"$30–80","6–12 weeks","$300–6k/mo","Create animated bedtime stories and nursery songs with AI for YouTube.",
["Design two or three recurring characters and keep their look consistent.","Write short moral stories and generate scenes in Higgsfield.","Narrate with a warm ElevenLabs voice and add a simple song from Suno.","Edit in CapCut and publish three long videos plus daily Shorts each week.","Follow the platform rules for made-for-kids content, then add books and merch."],
["higgsfield","elevenlabs","suno","capcut"]],
["Link-in-Bio Mini Store","Creator",0,"$0–30","2–4 weeks","$200–5k/mo","Turn a small audience into income with one link that sells a guide, a call and a freebie.",
["Write a short paid guide that solves the question you get asked most.","Set up Stan Store with a free lead magnet, the guide and a paid call.","Design covers in Canva so the page feels like a brand.","Use ManyChat to DM the link when people comment a keyword.","Follow up by email with Kit and launch a higher-priced offer to buyers."],
["stan","canva","manychat","kit"]],
["AI Voiceover Studio","Service",0,"$5–30","1–3 weeks","$300–3k/mo","Deliver fast voiceovers for ads, explainers and audiobooks using licensed AI voices.",
["Create six demo reads in different styles with ElevenLabs.","Learn pacing and pronunciation fixes so output sounds human.","Clean and master audio in Descript.","List gigs on Fiverr with 24-hour delivery as your edge.","Offer multilingual dubbing packages to YouTubers as a premium tier."],
["elevenlabs","descript","fiverr"]],
["Thumbnail Design Service","Service",0,"$0–30","1–3 weeks","$500–5k/mo","Design YouTube thumbnails that lift click-through rate. Creators pay well for every extra percent.",
["Rebuild 10 thumbnails from big channels to learn the patterns.","Create face cut-outs and backgrounds faster with Leonardo.Ai, then compose in Canva.","Use vidIQ to show prospects where their click-through rate lags.","Send three free redesigns to mid-size creators.","Sell monthly packages with two test variants per video."],
["canva","leonardo","vidiq","fiverr"]],
["Caption & Subtitle Service","Service",0,"$0–40","1–2 weeks","$300–3k/mo","Add punchy animated captions and translations to short-form videos.",
["Pick a caption style and make before/after samples.","Process videos in Submagic and fix every error by hand.","Offer translated subtitles using Descript.","Find clients on Upwork and in creator communities.","Sell bundles of 30 videos per month with 24-hour turnaround."],
["submagic","descript","capcut","upwork"]],
["AI Influencer Persona","AI Creator",1,"$50–150","6–12 weeks","$500–10k/mo","Build a consistent virtual persona, grow an audience and monetise with brand deals and subscriptions.",
["Define the character: look, backstory, niche and tone of voice.","Lock a consistent face with reference images in Higgsfield or Leonardo.Ai.","Post daily photos and short videos; give the persona a voice with ElevenLabs.","Clearly label the account as AI, which most platforms and brands require.","Monetise with sponsored posts and a subscription page on a platform that allows AI creators, like Fanvue."],
["higgsfield","leonardo","elevenlabs","fanvue"]],
["Social Media Management","Agency",1,"$30–100","2–4 weeks","$1.5k–8k/mo","Run social accounts for local and online businesses on a monthly retainer.",
["Choose one industry so you can reuse ideas across clients.","Build a content system in Notion: pillars, calendar and approval flow.","Design templates in Canva and batch a month of posts in two days.","Schedule and report with Metricool so clients see growth.","Land clients by auditing their profile in a short video and sending it to them."],
["metricool","canva","notion","later"]],
["Short-Form Editing Agency","Agency",1,"$30–100","2–4 weeks","$2k–10k/mo","Edit Reels, Shorts and TikToks for coaches and founders who film but never post.",
["Define a signature editing style and build a six-clip showreel.","Create presets in CapCut and Descript so each clip takes under 30 minutes.","Use OpusClip to find the strongest moments in long recordings.","Offer a free test edit to creators with good content and weak editing.","Sell 20 or 30 clips per month and hire a junior editor at three clients."],
["capcut","descript","opusclip","notion"]],
["Podcast-to-Clips Studio","Service",1,"$40–120","2–4 weeks","$1.5k–7k/mo","Record, edit and repurpose podcasts into a week of clips, quotes and posts.",
["Offer one package: one episode in, twelve assets out.","Record guests remotely in studio quality with Riverside.","Edit by text in Descript and pull clips with OpusClip.","Write show notes and posts with Claude from the transcript.","Pitch business podcasts that publish audio only and have no clips."],
["riverside","descript","opusclip","claude"]],
["YouTube Automation","Content",1,"$50–200","8–16 weeks","$500–10k/mo","Run a faceless long-form YouTube channel with a scripted, repeatable production line.",
["Pick a high-RPM niche such as finance, software or business stories.","Validate topics with vidIQ: look for outlier videos on small channels.","Script with a strong first 30 seconds, voice with ElevenLabs, assemble in InVideo AI.","Test titles and thumbnails with TubeBuddy.","Publish twice a week for three months before judging; then add sponsors and affiliates."],
["invideo","elevenlabs","vidiq","tubebuddy"]],
["Paid Community","Community",1,"$0–100","3–6 weeks","$1k–15k/mo","Charge a monthly fee for access to a focused group, weekly calls and shared resources.",
["Choose a transformation people want, not a topic: land your first design client.","Post useful content daily and invite followers to a waitlist.","Open on Skool or Whop with founding-member pricing.","Run one live call a week and celebrate member wins publicly.","Raise the price every 50 members and let members refer friends."],
["skool","whop","circle","stan"]],
["Online Mini-Course","Education",1,"$0–150","3–6 weeks","$500–10k/mo","Package one skill into a two-hour course and sell it to your audience.",
["Pre-sell the course from an outline to confirm people will pay.","Record lessons as screen recordings with Tella.","Host on Teachable or Kajabi with a simple checkout.","Launch to an email list in Kit with a five-day sequence.","Collect testimonials and turn the best lesson into free content."],
["tella","teachable","kajabi","kit"]],
["LinkedIn Ghostwriting","Service",1,"$0–80","2–4 weeks","$2k–12k/mo","Write LinkedIn posts for founders and executives who want inbound leads.",
["Grow your own profile first by posting daily for 30 days.","Interview each client for an hour a month to capture stories and opinions.","Draft with Claude, then edit hard so every post sounds like them.","Schedule and track with Taplio or Typefully.","Charge per month for 12 to 16 posts and report leads, not likes."],
["taplio","claude","typefully","notion"]],
["X Growth & Sponsorships","Creator",1,"$0–50","6–12 weeks","$500–8k/mo","Build an audience on X and Threads in one niche and monetise with sponsors and your newsletter.",
["Pick a niche where companies have budgets: AI, dev tools, finance.","Write two posts and one thread per day in Typefully.","Reply to large accounts within minutes of them posting.","Move followers to a beehiiv newsletter you own.","Sell bundled sponsorships: one thread plus one newsletter slot."],
["typefully","beehiiv","canva"]],
["TikTok Dropshipping","E-commerce",1,"$200–600","3–6 weeks","$500–15k/mo","Sell one trending product through a simple store, driven by organic and paid short video.",
["Find a product with a clear wow moment that is already selling on TikTok.","Build a one-product Shopify store with fast checkout.","Source through Zendrop or AutoDS with shipping under ten days.","Post five videos a day made in CapCut and test small ad budgets on winners.","Add an upsell and email flows before scaling ad spend."],
["shopify","zendrop","autods","capcut"]],
["AI Music Channel","Content",1,"$10–60","8–16 weeks","$200–5k/mo","Publish themed AI music such as lo-fi, focus or sleep playlists on YouTube and streaming.",
["Pick a listening occasion: deep work, rainy night, gym.","Generate and curate tracks with Suno; check its licence terms for commercial use.","Create a looping visual in Canva and build one-hour mixes in CapCut.","Optimise titles with vidIQ and publish three mixes a week.","Distribute to streaming services and sell licences to creators."],
["suno","capcut","canva","vidiq"]],
["Framer Sites for Creators","Service",1,"$20–80","2–4 weeks","$2k–10k/mo","Build clean personal sites and landing pages for creators and consultants in days.",
["Design three template-quality sites in Framer for imaginary clients.","Offer a fixed-scope package: five sections, delivered in five days.","Collect content with a Tally intake form.","Register domains through Namecheap and hand over with a recorded walkthrough.","Upsell monthly updates and a second landing page for launches."],
["framer","tally","namecheap","webflow"]],
["Reels for Local Business","Agency",1,"$50–200","1–3 weeks","$1.5k–8k/mo","Film and edit a month of Reels in one visit for restaurants, gyms and salons.",
["Walk into ten local businesses and show them a competitor whose Reels are working.","Shoot 12 to 15 clips in a two-hour visit using a shot list.","Edit in CapCut and brand the covers in Canva.","Schedule with Metricool and set up ManyChat for booking replies.","Charge monthly and add ad management once organic works."],
["capcut","canva","metricool","manychat"]],
["DM Automation Setup","Service",1,"$15–60","1–3 weeks","$1k–6k/mo","Set up comment-to-DM funnels that turn creators viral posts into leads and sales.",
["Build the funnel on your own account first so you have proof.","Map the flow: keyword comment, DM, email capture, offer.","Build it in ManyChat and connect to Kit or Stan Store through Make.","Pitch creators who say link in bio on posts with thousands of comments.","Charge setup plus a monthly optimisation fee."],
["manychat","make","kit","stan"]],
["AI Product Photography","Service",1,"$30–100","2–3 weeks","$1k–8k/mo","Turn plain product photos into lifestyle shots and short videos without a studio.",
["Collect product photos from small brands and create before/after samples.","Generate scenes and motion in Higgsfield; fix details in Leonardo.Ai or Freepik.","Deliver image packs sized for store, ads and social.","Reach Shopify store owners with a free sample of their own product.","Sell per-product packs, then a monthly content subscription."],
["higgsfield","leonardo","freepik","shopify"]],
["SEO Affiliate Blog","Affiliate",1,"$50–150","3–6 months","$300–8k/mo","Publish genuinely helpful comparison and how-to articles that earn affiliate commission.",
["Pick a niche with recurring-commission software or high-ticket gear.","Find low-competition keywords with Semrush.","Host WordPress on Hostinger and publish 30 articles based on real testing.","Optimise each piece with Surfer; draft outlines with Claude but add first-hand experience.","Repurpose every article into Shorts and Pins for traffic beyond search."],
["hostinger","semrush","surfer","claude"]],
["AI Avatar Video Studio","AI Agency",1,"$30–120","2–4 weeks","$1.5k–8k/mo","Produce training, explainer and multilingual videos with AI presenters for companies.",
["Create three samples: product explainer, onboarding video, translated ad.","Produce presenters in HeyGen or Synthesia and refine voices with ElevenLabs.","Design branded slides and lower-thirds in Canva.","Pitch HR and marketing teams with the cost difference versus filming.","Sell per finished minute and offer translation into five languages."],
["heygen","synthesia","elevenlabs","canva"]],
["TikTok Live Selling","E-commerce",1,"$50–300","2–4 weeks","$500–12k/mo","Sell products during live streams, your own or as a host for brands.",
["Pick a demonstrable category: beauty, gadgets, collectibles.","Set up scenes and alerts with Streamlabs and a clean, bright backdrop.","List products through TikTok Shop and plan a one-hour run of show.","Go live at the same time daily and clip highlights with CapCut.","Offer live-hosting as a service to brands once you have numbers."],
["tiktokshop","streamlabs","capcut"]],
["Paid Live Workshops","Education",1,"$0–60","2–4 weeks","$500–8k/mo","Teach one practical outcome in a 90-minute paid live session, then sell the replay.",
["Pick a result people can reach in one sitting.","Build slides in Canva or Gamma and a checkout on Stan Store.","Promote for ten days with daily tips and an email sequence in Kit.","Deliver live, record with Tella and send the replay.","Turn the recording into an evergreen product and repeat monthly."],
["stan","kit","tella","gamma"]],
["Pitch Deck Studio","Service",1,"$0–40","2–4 weeks","$1k–8k/mo","Design investor and sales decks for founders who need to look credible fast.",
["Redesign three public startup decks to build a portfolio.","Structure the story first, then draft layouts quickly with Gamma.","Polish the final visuals in Canva with the client brand.","Find founders on Upwork and in startup communities on X and LinkedIn.","Offer a 72-hour express tier at a premium."],
["gamma","canva","upwork"]],
["AI Automation Agency","AI Agency",2,"$50–200","3–8 weeks","$3k–20k/mo","Build automations and AI workflows that remove repetitive work for small businesses.",
["Choose one industry and list its five most repetitive tasks.","Build three demo workflows in Make or n8n, such as lead intake to CRM to follow-up.","Use Claude for the AI steps: summarising, classifying, drafting replies.","Book calls through cold email with Instantly, offering a free workflow audit.","Charge a setup fee plus monthly maintenance; document everything in a client hub."],
["make","n8n","claude","instantly"]],
["AI Chatbot Agency","AI Agency",2,"$50–200","3–6 weeks","$2k–15k/mo","Install AI chat agents that answer questions and book appointments for local businesses.",
["Pick a vertical with missed enquiries: dentists, real estate, home services.","Build a demo bot in Voiceflow trained on a real business website.","Connect it to Instagram and WhatsApp with ManyChat and to a CRM in GoHighLevel.","Show owners the demo answering their own customers questions.","Charge setup plus a monthly fee tied to leads handled."],
["voiceflow","manychat","gohighlevel","make"]],
["AI Phone Agent Agency","AI Agency",2,"$100–300","4–8 weeks","$3k–20k/mo","Deploy AI voice agents that answer calls, qualify leads and book appointments around the clock.",
["Choose businesses that lose money on missed calls: clinics, plumbers, restaurants.","Build a voice agent in Vapi or Retell AI with a natural ElevenLabs voice.","Connect booking and call logs to GoHighLevel.","Let prospects call a demo number for their own business type.","Bill a setup fee plus usage, and check local rules on call recording and AI disclosure."],
["vapi","retell","elevenlabs","gohighlevel"]],
["Cold Email Lead Gen","Agency",2,"$150–400","4–8 weeks","$3k–25k/mo","Book qualified sales meetings for B2B companies using targeted cold outreach.",
["Niche down to one buyer type so your messaging gets sharp.","Build lead lists in Apollo and enrich them with Clay.","Set up domains and inboxes, warm them and send with Instantly or Smartlead.","Write short, specific emails and follow anti-spam rules for each region.","Charge a retainer plus a fee per booked meeting."],
["instantly","smartlead","apollo","clay"]],
["Vibe-Coded Micro-SaaS","Software",2,"$50–200","4–12 weeks","$500–20k/mo","Ship a small paid tool that solves one annoying problem for a niche you understand.",
["Find a problem people already pay to solve with spreadsheets or freelancers.","Build the first version in a weekend with Lovable, then refine in Cursor.","Charge from day one with Stripe.","Build in public: post progress and demos daily on X and TikTok.","Launch an affiliate program with Rewardful so creators sell it for you."],
["lovable","cursor","stripe","rewardful"]],
["No-Code App Studio","Software",2,"$50–200","3–6 weeks","$3k–15k/mo","Build client portals, internal tools and MVPs for businesses without writing code.",
["Pick one type of build, such as client portals for agencies.","Create two demo apps in Softr or Bubble on top of Airtable.","Automate the workflows around them with Make.","Sell fixed-price builds delivered in two weeks.","Add a monthly support plan and turn repeat requests into a template product."],
["softr","bubble","airtable","make"]],
["DTC Shopify Brand","E-commerce",2,"$500–3k","2–4 months","$1k–50k/mo","Build a real brand around one product category with content as the growth engine.",
["Find a product you can improve or position differently, and order samples.","Build a branded Shopify store with strong product pages.","Create launch content: lifestyle visuals in Higgsfield plus real customer videos.","Set up Klaviyo welcome, cart and post-purchase flows before launch.","Seed 50 creators with free product and turn the best videos into ads."],
["shopify","klaviyo","higgsfield","canva"]],
["Ad Creative Agency","Agency",2,"$100–300","4–8 weeks","$4k–25k/mo","Supply brands with a steady stream of tested ad creatives, both static and video.",
["Learn creative strategy: angles, hooks and how to read ad account data.","Produce concepts fast with Higgsfield and Arcads, then finish in Canva and CapCut.","Deliver in sprints of 15 to 20 creatives with a clear testing plan.","Share weekly learnings in a Notion portal so clients see the thinking.","Price by sprint and move to performance bonuses when results are proven."],
["higgsfield","arcads","canva","notion"]],
["Theme Page Network","Media",2,"$100–400","3–6 months","$2k–20k/mo","Operate several themed accounts and monetise the combined reach.",
["Prove one page first, then document the exact process.","Launch four more pages in adjacent niches using the same system.","Hire editors and batch content in CapCut; schedule everything with Metricool.","Route traffic with ManyChat to offers, affiliates and your own products.","Sell network-wide promo packages to brands and run paid communities on Whop."],
["metricool","capcut","manychat","whop"]],
["White-Label CRM SaaS","Software",2,"$300–500","4–10 weeks","$2k–30k/mo","Resell a white-labelled CRM under your brand, pre-built for one industry.",
["Pick an industry and map its lead-to-customer journey.","Build a snapshot in GoHighLevel: pipelines, automations, templates.","Connect extra tools with Make where needed.","Acquire users with cold email through Instantly and a free onboarding call.","Charge monthly per account and build a Skool community for support and upsells."],
["gohighlevel","make","instantly","skool"]],
["AI Music Video Studio","AI Agency",2,"$100–300","3–6 weeks","$2k–15k/mo","Create AI-generated music videos and visualisers for independent artists and labels.",
["Make two spec videos for released tracks in different visual styles.","Storyboard to the beat, then generate shots in Higgsfield and Runway.","Edit and colour in CapCut; create vertical cuts for social.","Reach artists and managers with a 15-second custom teaser.","Offer tiers: visualiser, lyric video, full narrative video."],
["higgsfield","runway","capcut","suno"]],
["Programmatic SEO Sites","Media",2,"$100–300","3–6 months","$500–15k/mo","Build sites that answer thousands of specific searches from a structured dataset.",
["Find a repeating query pattern with real data behind it.","Collect and clean the dataset in Airtable.","Design page templates in Webflow and generate useful copy with Claude.","Check demand and competition with Semrush before publishing at scale.","Monetise with affiliates, lead forms or display ads once traffic arrives."],
["webflow","airtable","claude","semrush"]],
["Cohort-Based Course","Education",2,"$100–400","6–10 weeks","$3k–40k per cohort","Teach a premium, live, four-week program with a community and accountability.",
["Run a free workshop to prove you can get people a result.","Design a four-week curriculum with one deliverable per week.","Host the group on Circle and sessions on Riverside.","Sell through an application form and an email sequence in Kit.","Collect case studies and raise the price for each new cohort."],
["circle","riverside","kit","kajabi"]],
["Chrome Extension Biz","Software",2,"$20–150","4–10 weeks","$300–15k/mo","Build a small browser extension that improves a tool millions already use.",
["Find a missing feature people complain about on a popular site.","Build the extension with Cursor and keep permissions minimal.","Create a landing page in Framer and take payments with Gumroad.","Demo it in 20-second videos aimed at that tool's user community.","Add a free tier and an affiliate program through Rewardful."],
["cursor","framer","gumroad","rewardful"]],
["Podcast Production Agency","Agency",2,"$100–300","4–8 weeks","$3k–15k/mo","Run entire video podcasts for B2B companies, from guest booking to distribution.",
["Position it as a relationship and pipeline tool, not just content.","Standardise production: Riverside recording, Descript edit, OpusClip shorts.","Manage guests and episodes in a Notion pipeline.","Pitch companies whose competitors already have a show.","Charge monthly for four episodes and add LinkedIn distribution as an upsell."],
["riverside","descript","opusclip","notion"]],
["Framer Template Store","Digital Product",2,"$20–60","4–8 weeks","$500–10k/mo","Design premium website templates and sell them repeatedly on marketplaces and your own store.",
["Study the top-selling templates and find an underserved category.","Design and build a polished template in Framer or Webflow with real copy.","Submit to the official marketplace and sell direct with Gumroad.","Share the design process and motion details on X with Typefully.","Release a new template monthly and bundle them into an all-access pass."],
["framer","webflow","gumroad","typefully"]],
["AI Micro-Drama Studio","AI Studio",3,"$300–1k","3–6 months","$1k–50k/mo","Produce serialised vertical dramas with AI video, a format growing fast on short-video apps.",
["Study hit micro-dramas: cliffhanger every 60 seconds, simple high-stakes plots.","Write a 30-episode season and lock character designs.","Generate scenes in Higgsfield and Runway with consistent characters; voice with ElevenLabs.","Edit in CapCut, release free episodes on TikTok and gate the rest.","License the series to drama apps or sell episode unlocks directly."],
["higgsfield","runway","elevenlabs","capcut"]],
["Viral Consumer App","Software",3,"$200–2k","3–6 months","$0–100k/mo","Build a simple mobile app and grow it with a high-volume short-video strategy.",
["Find an app idea with a visual, shareable moment built in.","Build the first version with Cursor or Replit and ship in weeks.","Add a paywall after the first value moment.","Produce dozens of demo videos a week using Arcads and Higgsfield, plus real creators.","Scale the formats that convert and iterate on retention weekly."],
["cursor","replit","arcads","higgsfield"]],
["Vertical AI Agent SaaS","Software",3,"$200–1.5k","3–6 months","$2k–100k/mo","Build an AI agent that does one job end to end for one industry and sell it as a subscription.",
["Work inside the industry or with a design partner to learn the workflow deeply.","Prototype the agent in n8n with Claude before writing custom code.","Rebuild the proven flow as a product with Cursor.","Charge early design partners and measure hours saved.","Grow with founder-led content and a partner program run on Rewardful."],
["n8n","claude","cursor","rewardful"]],
["Creator Product Brand","E-commerce",3,"$2k–10k","4–8 months","$2k–200k/mo","Launch a physical product line on top of an engaged audience, yours or a partner creator's.",
["Start from audience demand: survey followers and pre-sell.","Develop the product with a manufacturer and order a small first run.","Build a Shopify store and connect TikTok Shop.","Launch with a content calendar mixing creator video and Higgsfield visuals.","Retain customers with Klaviyo flows and a subscription option."],
["shopify","tiktokshop","klaviyo","higgsfield"]],
["Faceless Media Company","Media",3,"$500–3k","6–12 months","$5k–100k/mo","Own a portfolio of faceless channels and newsletters run by a small remote team.",
["Scale one profitable channel into a documented production system.","Hire writers and editors; manage the pipeline in Notion.","Produce with InVideo AI and ElevenLabs to keep cost per video low.","Launch a beehiiv newsletter per niche to own the audience.","Sell sponsorship across the portfolio and acquire small channels."],
["invideo","elevenlabs","beehiiv","notion"]],
["Virtual Talent Agency","AI Studio",3,"$300–2k","4–8 months","$3k–80k/mo","Create and manage a roster of virtual influencers and license them to brands.",
["Design three distinct personas for different markets.","Build consistent models and motion in Higgsfield and Leonardo.Ai; voices in ElevenLabs.","Grow each persona's accounts with a daily content schedule.","Sign brand campaigns with clear AI disclosure and usage terms.","Add subscription revenue on Fanvue and white-label personas for brands."],
["higgsfield","leonardo","elevenlabs","fanvue"]],
["Online Academy","Education",3,"$500–3k","4–8 months","$5k–150k/mo","Build a multi-course school with a community, coaches and a sales team.",
["Prove one flagship course with strong student results.","Add a community on Circle and structured programs in Kajabi.","Record expert sessions with Riverside to widen the curriculum.","Run the sales pipeline and follow-ups in GoHighLevel.","Hire coaches from your best graduates and add a certification."],
["kajabi","circle","riverside","gohighlevel"]],
["Affiliate Funnel Media","Affiliate",3,"$500–5k","2–4 months","$1k–80k/mo","Run paid traffic to your own funnels that promote high-commission offers.",
["Pick an offer with strong payouts and a compliant, proven sales page.","Build a bridge page and email follow-up in Systeme.io.","Produce ad creatives with Higgsfield and Canva.","Start with small daily budgets and kill losers quickly.","Scale winners carefully and follow every ad platform and disclosure rule."],
["systeme","higgsfield","canva","kit"]]
];

/* ---------- helpers shared by the wheel page and the guide pages ---------- */
// logo of a website (Google's icon service). KDP's own icon is only 16 px, so it borrows Amazon's
const iconOf=(domain,size=64)=>"https://www.google.com/s2/favicons?domain="+(domain==="kdp.amazon.com"?"amazon.com":domain)+"&sz="+size;
const slugOf=n=>n.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
// link to the detailed guide of a business: hand-written playbook if it exists, else the generated guide
const guideHref=(name,base="playbooks/")=>PLAYBOOKS[name]?PLAYBOOKS[name].replace(/^playbooks\//,base):base+"guide.html?b="+slugOf(name);

/* ---------- prices ----------
   The payment links are in playbooks/checkout-links.js, written by tools/setup-stripe.mjs. After changing a price here, run it again. */
const PRICE={single:9,bundle:49};
// Who sells: shown in playbooks/legal.html. Real payments stay closed until name, address and email are filled in. vat: "IT…" or "" if none.
const SELLER={name:"Leonardo Pezzetti",address:"Via Residenza Campo 141, 20054 Segrate (MI), Italy",vat:"",email:"official.spinup@gmail.com"};
const sellerReady=()=>!!(SELLER.name&&SELLER.address&&SELLER.email);
/* ---------- sponsors ----------
   Paid placements, asked for on playbooks/partners.html and added here by hand after the owner accepts and is paid.
   Each one shows only from its first to its last day, always labelled "Sponsored", and never replaces the recommended tools or video picks.
   { type:"tool"|"video", name:"Acme", text:"One line, max 140 characters", url:"https://…", guides:["Curated Newsletter"] or "all", from:"2027-01-01", until:"2027-01-31" }
   Videos open on YouTube and are never played inside the page: YouTube does not allow selling ads around its player. */
const SPONSORS=[];
const SPONSOR_PRICE={tool:29,video:19};   // US dollars a month, for one guide (shown on partners.html; nothing is charged automatically)
const day=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const sponsorsFor=name=>{const t=day(new Date());return SPONSORS.filter(s=>/^https?:\/\//.test(s.url)&&s.from<=t&&t<=s.until&&(s.guides==="all"||s.guides.includes(name)))};
/* Launch offer (the only scarcity on the site, and it is real by construction):
   PRICE applies until the end of OFFER.ends (YYYY-MM-DD); from the next day OFFER.regular applies automatically,
   the countdown disappears and nothing is crossed out. Leave ends "" for no offer. Only set a date you will keep,
   and change the provider's prices on the same day. */
const OFFER={ends:"",regular:{single:19,bundle:79}};
// did this visitor buy this guide? (display only, filled by playbooks/account.js: the content itself is encrypted)
const owned=name=>{try{const p=(JSON.parse(localStorage.getItem("spinup-owned"))||{}).products||[];return p.includes("all")||p.includes(slugOf(name))}catch(e){return false}};
const pricing=()=>{const end=OFFER.ends?new Date(OFFER.ends+"T23:59:59"):null,ok=end&&!isNaN(end),live=ok&&end>new Date(),p=ok&&!live?OFFER.regular:PRICE;
  return{single:p.single,bundle:p.bundle,launch:!!live,ends:live?end:null,regular:OFFER.regular}};
// "3d 04:12:55" until a date (empty string once it has passed)
const countdown=end=>{let t=Math.floor((end-new Date())/1000);if(t<=0)return"";const d=Math.floor(t/86400),h=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),x=t%60,z=n=>String(n).padStart(2,"0");return(d?d+"d ":"")+z(h)+":"+z(m)+":"+z(x)};

/* ---------- curated YouTube picks: business name -> one [videoId, title, channel] per step/chapter ----------
   Chosen by hand with the scoring in CLAUDE.md ("Video picks"). Titles/channels checked via YouTube oEmbed on 2026-11-27.
   A step with no pick (null) falls back to a YouTube search link built from the step text. */
const VIDEOS={
"AI Content for Brands":[
["32jk4GpkH0s","Ranking Every SMMA Niche From Best to Worst (2026)","Jordan Platten"],
["3W1VhiKLNp4","Master Higgsfield AI in 20 Minutes (Beginner Tutorial)","Metics Media"],
["oUU1Lj7hcNU","How To Make VIRAL Captions in CapCut","Aeovisuals"],
["dX7-ojw2Tzo","How To Get Clients With Instagram (3 Cold Outreach Methods)","Tyson 4D"],
["ld-jvBATmGA","What to Charge for Social Media Management Packages","Latasha James"]],
"AI UGC Ad Studio":[
["OOSA00ctuPE","How to Use the Facebook Ads Library for Your Business (Step-by-Step Tutorial)","HubSpot Marketing"],
["t-Xf12o4jt4","I tested over 1000 ads. Here are the hooks ACTUALLY making MONEY","Dara Denney"],
["eoSCoD--npk","How to Make Realistic UGC Ads with AI (Full Course)","Youri van Hofwegen"],
["CTp-lAComZQ","AI Video Editor: Create UGC Ads with CapCut Agent | CapCut PC","This is James"],
["NqDWRJMOgEA","How To Get Clients Using Cold Email- A Step-by-Step Guide","Alex Berman"]],
"Faceless Shorts Channel":[
["G4NHwfZbEzY","The BEST YouTube Shorts Niches in 2026 *MONETIZABLE*","Alex Christian"],
["2byPP_9F0-Q","Give me 15 mins, and I'll make your hooks impossible to skip","Kallaway"],
["yDTbAxJ3sKI","How to Use ElevenLabs AI (Complete Voiceover Beginner Tutorial)","Kevin Stratvert"],
["I_192sI3UPM","vidIQ Tutorial for Beginners (Step-by-Step)","Kevin Stratvert"],
["DqeOlPbEDRI","YouTube's Just Changed The Monetization Requirements","vidIQ"]],
"Clipping for Creators":[
["XlQI78muAbY","How to make $2,000/mo clipping with AI","Cole Corcoran"],
["dvO5NsYovM4","OpusClip Tutorial 2026: Full Step-By-Step Beginner Guide","OpusClip"],
["mY2Dnf-XA2A","How to Edit Viral Shorts in 2026 (Submagic Tutorial)","Submagic Studio"],
["cRvaGEkUmso","Content Rewards Clipping: Complete Beginner Guide (Warm-Up + Tier 1 Audience)","Lewis "],
["oaudNk6MJ0k","How to Get Your First Editing Client With Outreach (Full Blueprint)","Norman Zizoff"]],
"Digital Templates Shop":[
["YeHnafhoclE","I have too many digital product ideas (35+ to steal)","Richard Yu"],
["V6xU-P9FHJA","How to Use Claude AI to Create & Sell Notion Templates on Etsy","Money With Mak","link"],
["JHwDZpQbvTQ","Gumroad Tutorial for Beginners: Make Money From Your Store Today!","Aurelius Tjin"],
["YvtQQdqEWZI","How I Market My Digital Products (It’s Literally FREE)","Rochelle Be"],
["GO6VCcLlnLs","How I RAISE PRICES without losing sales...(using this psychological trick)","Alex Hormozi","link"]],
"Print-on-Demand Merch":[
["CbilfDJi9D4","Etsy Print on Demand Tutorial: How I Used Claude AI to Find a Niche Nobody's Touched (FREE PROMPT)","Teanna Scot"],
["pd_DDmlDghw","Stop Wasting Hours on T-Shirt Design. Use This AI Process Instead.","Meg Heckman"],
["DA4wT3JEa2o","How to Start Selling on Etsy with Printful – Full Setup Tutorial","Printful Custom Printing"],
["4p0sHfByfaU","How I Market My Print On Demand Business FOR FREE! ( This actually gets you sales with NO paid Ads)","Money With Mak"],
["F9zMw3sHwWk","How I Turn 1 Design Into 5 Bestsellers (Etsy POD Scaling Method!)","Emily Odio-Sutton"]],
"UGC Creator for Brands":[
["ADvpe7eXYp8","How to create a Killer UGC video (THE ONLY VIDEO YOU NEED)","Sydney Mohni"],
["DAZ90UMcFtE","How to Create a UGC Portfolio in Canva (Step-by-Step Tutorial)","Create Your Influence"],
["chjI9UVl6p8","10 CapCut Tricks That Look Hard And Aren't","Matt Loui"],
["vUCAs55jBrA","HOW TO PITCH AND LAND YOUR FIRST BRAND COLLABORATION | Free Pitch Template and Walkthrough","Modern Millie"],
["yk-MfJgA3eo","UGC Rates in 2026: A Simple Pricing System + Usage Rights Explained","Anna | A+ Socials"]],
"Niche Theme Page":[
["mRBuqBFapZw","I Found the 7 Best Faceless INSTAGRAM Niches","DIGITAL INCOME PROJECT"],
["eea_h19WF00","How to Create 30 Days of Content in under 60 Minutes Using AI (Claude + Canva)","Modern Millie"],
["_5GWhkr6EUo","Complete guide to Metricool! | 2026 Social Media Management Tool","Jade Beason"],
["lnmfi-Td6dw","What Is Manychat? How DM Automation Boosts Instagram 10X","Build Your Tribe"],
["B7tZw_EK35c","How To Build A $100,000 Theme Page Business On Instagram","Josh Ryan"]],
"TikTok Shop Affiliate":[
["Fx75-rqsNmc","TikTok Shop Affiliate Course (Easiest way to make 10k a month)","Annamaria Prideaux"],
["RLNN0BnRKSE","The ONLY 6 Hooks You Need To Make $30K/Mo on TikTok Shop Affiliate","C.J. Weber"],
["7rf9e40eXrA","CapCut Tutorial for Beginners (2026): Full Video Editing Guide","Independent Creator Academy","link"],
["htmvtQC9XJU","How I Use Data to Make Better TikTok Shop Decisions Using FastMoss","Yoma James Kukor"],
["eNZksIy3_DE","If I Had to Make $1000/Day With TikTok Shop Affiliate, I'd Do This","Brian Blum"]],
"Carousel Design Service":[
["uhbeDrdmCoI","You're Making Carousels Wrong (Fix in 3 Easy Steps).","Grow with Alex"],
["Bu7StChggB8","Create Every Carousel You Need This Month in Just a Few Canva Clicks","Created by Wayne"],
["Slr6iP5roLU","Gamma AI Tutorial: Create Presentations with AI","Kevin Stratvert"],
["w7g08dVTwaE","Watch this to get your first 5 customers","Alex Hormozi","link"],
["ld-jvBATmGA","What to Charge for Social Media Management Packages","Latasha James"]],
"AI Art & Wallpaper Shop":[
["Q8GhEW3ZB6M","what i wish i knew about selling digital products on etsy | printable art niche","Tatyana Savage"],
["oATHnVSge50","Leonardo AI Tutorial 2026 | Create Stunning AI Images Step by Step!","Ai Source"],
["m8T-qpHB2pM","Complete Tutorial: Create Stunning Wall Art Mockups for Your Etsy Store That Drive Sales in Canva","Bulk Mockup"],
["0n6EgWDxDGI","Etsy SEO 2026: How to Get Your Shop Found by ChatGPT & AI Search (GEO for Etsy Sellers)","Nancy Badillo"],
["l0sYGLdIiRw","How to Use Pinterest to Increase Etsy Sales (5 Steps)","Courtney Nichole"]],
"Curated Newsletter":[
["ozWseKZV6Ac","How to Start an Email Newsletter","Ali Abdaal"],
["gSI1O2mVNR0","Beehiiv Tutorial for Beginners 2026  Complete Guide to Start & Grow Your Newsletter","TechoPedia"],
["k6zhxfwuFh8","The 4 Claude Skills That Run My Newsletter Every Week","beehiiv"],
["oTp37TSeU_I","5 Ways To Get Your First 1,000 Newsletter Subscribers (From Scratch)","Matt McGarry - GrowLetter"],
["ELxfeUy81Vk","How to Monetize Your Newsletter with beehiiv Ad Network (Tutorial)","beehiiv"]],
"Pinterest Affiliate Pins":[
["uzAmDOENYbY","7 Best Pinterest Niches for 2026 to Make Money Online (Beginner Friendly)","Pin Generator"],
["v-rLMlZ_s4I","7 Best Affiliate Networks You NEED To Join in 2026","Adam Enfroy"],
["v5DJmqJEPyE","Make 10 Pinterest Pins in 2 Minutes Using Styles in Canva!","Nancy Badillo"],
["pfJEtbNotKM","How to Start a Blog in 2026 (The Complete 6-Step Blueprint)","Hostinger Academy"],
["gej6eRSDlXs","Kit explained in 8 minutes | The email-first operating system for serious creators","Kit"]],
"Low-Content Books":[
["9JrlfMY-BmU","6 Amazon KDP Niches That Never Stops Selling (Beginner Friendly)","Sean Dollwet"],
["b9v3IPzJ24g","Create a Journal to Sell on Amazon KDP for FREE with Canva and AI","Sean Dollwet"],
["AgI6o6OQ-f4","How to Start Amazon KDP in 2026 (Beginner Tutorial)","Sean Dollwet"],
["DAcwG2QYMVg","The TikTok method that sells KDP books with ZERO ad spend","Elevate Publishers"],
["9ZoUYTutH6E","I Published 250 Books on Amazon KDP: Here’s What Actually Worked","Kevin Faggioli"]],
"Etsy Printables":[
["LVBdpCaV1cA","which digital products actually make money on etsy in 2026?","Tatyana Savage"],
["b3AfdN1SUps","How to Create PRINTABLES in CANVA to sell on ETSY (COMPLETE TUTORIAL)","Kate Hayes"],
["0n6EgWDxDGI","Etsy SEO 2026: How to Get Your Shop Found by ChatGPT & AI Search (GEO for Etsy Sellers)","Nancy Badillo"],
["_epMN_NmUqU","How to Legally Get Your Etsy Customer's Email (Sell More)","Bailey Vann"],
["jBIFeOdZfqc","Etsy just revealed how to get ready for the Holiday Season","Arriell Johnson"]],
"AI Kids Story Channel":[
["4LryAnzFLMw","How to Create AI Animated Stories That Make Money on YouTube in 2026 (Beginner Tutorial)","Joshua Mayo"],
["3W1VhiKLNp4","Master Higgsfield AI in 20 Minutes (Beginner Tutorial)","Metics Media"],
["yDTbAxJ3sKI","How to Use ElevenLabs AI (Complete Voiceover Beginner Tutorial)","Kevin Stratvert"],
["7rf9e40eXrA","CapCut Tutorial for Beginners (2026): Full Video Editing Guide","Independent Creator Academy","link"],
["KdIlQ9kq4F4","COPPA and YouTube: Answering Your Top Questions","YouTube Creators"]],
"Link-in-Bio Mini Store":[
["gjffmgucDSw","FULL COURSE: How to Build & Sell Digital Products With AI (Step by Step)","Richard Yu"],
["155DbFJPqUs","Stan Store Success Series with Professor T | Setting Up Your Stan Store","Stan For Creators"],
["-jPA44GaAAc","How to set up your BRAND KIT in Canva (2026 Canva Brand Kit Tutorial)","Kate Hayes"],
["a4QDpAYEh1Q","The Instagram DM Strategy That Got Me Over 6,300 New Leads & $440K In Sales","Alex Cattoni"],
["b55jlxXQW9w","Kit (formerly ConvertKit) Tutorial for Beginners: The Easiest Way to Start a Newsletter","EmailTooltester"]],
"AI Voiceover Studio":[
["yDTbAxJ3sKI","How to Use ElevenLabs AI (Complete Voiceover Beginner Tutorial)","Kevin Stratvert"],
["Vs6vJwmJL0Y","How to make AI Voiceovers that sound Human (2025 ElevenLabs Text to Speech Tutorial)","ElevenLabs"],
["6_TynUbev7I","Fix Bad Audio Fast: Descript’s AI Studio Sound Explained","Descript"],
["ibU75gcFZv4","How to Create a Top Ranking Fiverr Gig | Get your gigs on First Page Full Guide","Chris Farman "],
["CapfiSbuAvM","Translate your Video to 90+ Languages Using Dubbing v2","ElevenLabs"]],
"Thumbnail Design Service":[
["KE4zqD0ONDI","give me 9 minutes, I’ll make your thumbnails 81% better","Aprilynne Alter"],
["oATHnVSge50","Leonardo AI Tutorial 2026 | Create Stunning AI Images Step by Step!","Ai Source"],
["oTsIa7hxnzc","How To Grow Your YouTube Channel Using vidIQ in 2026 (Full-Guide)","vidIQ"],
["4IKP_q82b9k","How to Get Infinite Clients as a Thumbnail Designer","Nate Curtiss"],
["J3G2lWG4lHs","I Asked 100 Thumbnail Designers About Their Rates & How They Find Clients (Plus My Tips!)","KamalPreet Singh"]],
"Caption & Subtitle Service":[
["oUU1Lj7hcNU","How To Make VIRAL Captions in CapCut","Aeovisuals"],
["NKl2VbKuLDw","Submagic Tutorial for Beginners 2026 | How To Make VIRAL Short Form Videos with AI in Seconds!","Vince Opra"],
["AVOFeb9jJOc","Translate Videos AND Captions Automatically!! (Descript AI Tutorial)","Greg Preece"],
["7yrzV55suPY","How to Get Your First Upwork Invite (Even With Zero Jobs)","Upwork Academy "],
["ywvnw1jgHvQ","How I Built Monthly Retainers for My Video Production Business","Outlands Media Group"]],
"AI Influencer Persona":[
["qdmeVr6hp8c","I Created an AI influencer that broke the internet (full tutorial)","DIGITAL INCOME PROJECT"],
["3W1VhiKLNp4","Master Higgsfield AI in 20 Minutes (Beginner Tutorial)","Metics Media"],
["yDTbAxJ3sKI","How to Use ElevenLabs AI (Complete Voiceover Beginner Tutorial)","Kevin Stratvert"],
["HhE_RYfiH60","Facebook AI Content Rules Explained: When Do You Need an AI Label?","SM Strategy Lab"],
["DNAKnhyey10","How to Launch an AI Influencer Business With Fanvue (Step-by-Step)","Blog With Ben"]],
"Social Media Management":[
["ECKJXRksQtg","Best & Worst SMMA Niches for Beginners [FULL LIST OF NICHES FOR 2025]","2GuysBuildaBiz - David Schlais & Derek DeMike"],
["nlUItyo39n8","💅🏻 My Exact Framework for Managing Social Media Clients in Notion | Step-by-Step Client Onboarding","templatesbygabi"],
["eea_h19WF00","How to Create 30 Days of Content in under 60 Minutes Using AI (Claude + Canva)","Modern Millie"],
["_5GWhkr6EUo","Complete guide to Metricool! | 2026 Social Media Management Tool","Jade Beason"],
["_ep45ceQEhE","How I Book Sales Calls With Cold Loom Videos (step-by-step)","Ben Greening-James"]],
"Short-Form Editing Agency":[
["rCNZGkr3pk0","Create a PROFESSIONAL Video Editing PORTFOLIO in No Time","Drevn "],
["j4FzO2fF1kg","Forget After Effects: Claude + CapCut Is the Only Editing Stack You Need","Sanji Nai-Chien"],
["dvO5NsYovM4","OpusClip Tutorial 2026: Full Step-By-Step Beginner Guide","OpusClip"],
["Z361m_3sIiU","How To ACTUALLY Get Clients For Video Editing (On-Demand)","Sam P Dunn"],
["DwUpsOLPyIs","How to Price Your Video Editing Services in 2025 (Step-By-Step)","Norman Zizoff"]],
"Podcast-to-Clips Studio":[
["V6kAreDT62Q","How I Productized My Service to $100k/Month (copy me)","Greg Hickman"],
["r57fCrSaVwQ","Getting Started with Riverside: A Beginner's Guide to Recording and Editing","Riverside"],
["Dcy47CeXGFY","Edit Videos in Minutes, Not Hours (Descript AI)","Learn Online Video"],
["V8xsYJvbRpc","How I Automate 90% of My Social Media Content with Claude AI","Shane Hummus"],
["881Dr4lMey4","How To Write Killer Cold Emails That GUARANTEE Responses (45.8% Reply Rate?!)","Alex Berman"]],
"YouTube Automation":[
["Pd-1Xi8B-l8","How to Choose a YouTube Niche That Actually Grows","DecodingYT"],
["I_192sI3UPM","vidIQ Tutorial for Beginners (Step-by-Step)","Kevin Stratvert"],
["Yt0lBuR99H8","How to Start a Faceless YouTube Channel with InVideo AI (Full Guide)","AI Captain"],
["jKRiib3Xzoo","A/B testing on YouTube","YouTube Creators"],
["Out_by9xUOU","How To Get Brand Deals - The No BS Approach For Beginners","Nick Nimmin"]],
"Paid Community":[
["RmzMZGkDHCI","The Secrets to building an Online Community | ft.Alex Hormozi","The Skool School"],
["zKlgt1IHa-M","Daniel Priestley's Waitlist Strategy That'll Boost Your Business in 2024 (and Beyond)","ScoreApp"],
["iEbNgI07DNU","How to Start a Skool Community in 2026 (Complete Beginner Tutorial)","Gareth Lamb"],
["nEdGaVY7IK4","How to Build a Thriving Membership Community: 10 Do’s & Don’ts","Tom Ross"],
["GO6VCcLlnLs","How I RAISE PRICES without losing sales...(using this psychological trick)","Alex Hormozi","link"]],
"Online Mini-Course":[
["XNdYjAVeKPI","How To Pre-Sell An Online Course","Steve J Larsen"],
["Pggy3lpTxmM","How to use the Tella Screen Recorder (2026 Update)","Shannah Albert"],
["Pr77ZDOCRmE","Teachable Tutorial For Beginners (2026): Create & Sell Your First Course","Software Scope"],
["b55jlxXQW9w","Kit (formerly ConvertKit) Tutorial for Beginners: The Easiest Way to Start a Newsletter","EmailTooltester"],
["BmiOPbJfGBs","How To Get 10x More Client Testimonials & Referrals (Plus TWO Example Emails For You To Swipe)","Alex Cattoni"]],
"LinkedIn Ghostwriting":[
["_ZFncQNrOhw","How to Grow Your LinkedIn SO Fast in 2026 It Feels ILLEGAL","Diandra Escobar"],
["U19USLLpGsE","How To Interview Founders & CEOs (Ghostwriting Secrets)","Nicolas Cole"],
["SUAgeDmqvno","How to Train AI to Write in Your Exact Tone of Voice (Step-by-Step Claude Tutorial)","Elena Kell "],
["08aqQyCPACs","Taplio walkthrough","Taplio"],
["qfA0RkYube8","How To Price Your Services To Make MORE Money & Give MORE Value (Masterclass 3/5)","The Futur"]],
"X Growth & Sponsorships":[
["-21cDzIwuXM","How To Grow On X/Twitter In 2026 (Full Guide)","Jacob C. Edmunds"],
["qCtFrA0y2uY","Write better Twitter threads with Typefully","A Better Computer"],
["SJIZIgb-cCM","I Replied to 100 Tweets a Day for 7 Days","Sharbel A."],
["gSI1O2mVNR0","Beehiiv Tutorial for Beginners 2026  Complete Guide to Start & Grow Your Newsletter","TechoPedia"],
["ZtK_4aHylkE","How to make thousands in EVERY Newsletter With Sponsorship","Kate Emiley"]],
"TikTok Dropshipping":[
["lsDlihWbg9I","Easiest Way To Find Winning Products For Beginners In 2026","Jensen Tung"],
["27foEj8ujSI","How to Build a One Product Shopify Store in 2026 (Using AI)","Metics Media"],
["_C7IOH8m6zc","The ONLY Zendrop Tutorial You Need! How to Use Zendrop for Dropshipping 2026","Charlie Chang"],
["y3K2Mpwnm5M","How I Make AI Organic Videos That Go Viral","Thomas Creates"],
["pjkqcWoN0NA","Klaviyo Email Marketing Flows Tutorial for 2026 (FULL SETUP)","Max Sturtevant"]],
"AI Music Channel":[
["1D4FAvqy8aQ","How To Start an AI Music YouTube Channel (WITH Monetization)","Paul J Lipsky"],
["MI6vwl_ZHN8","Suno AI Tutorial For Beginners (2026) – Everything You NEED to KNOW!","Simon Crowe"],
["NZw75-PktjE","How to Create Lo-Fi Music Videos with AI in Minutes (Complete Guide)","Mia Meow"],
["cF0wTWOQE1s","give me 8 minutes, I'll make your titles 81% better","Aprilynne Alter"],
["eWR-bxzKhgo","How to Get Your AI Music on Spotify and Apple Music | Suno AI","Sir Gamma"]],
"Framer Sites for Creators":[
["BDrEB0S1YZg","Framer Tutorial: For Beginners (New 2026)","Ryan Hayward"],
["UQEn-ku1oYU","Brutally Honest Advice About Productized Services in 14 Minutes","Greg Hickman"],
["t1Xo30cPCcs","How to Build Online Form - Tally Forms Tutorial","Kevin Stratvert"],
["lwV77Jq2oCQ","Publishing and connecting a domain in Framer","Framer"],
["XUXERSYHQLs","How To Upsell Maintenance Plans In Your Web Design Agency","Abou Toure"]],
"Reels for Local Business":[
["m7rdbpmG9ck","How to Get Your First SMMA Client In 7 Days (Must watch!)","2GuysBuildaBiz - David Schlais & Derek DeMike"],
["fIKq_759008","How to film CINEMATIC REELS for restaurants | Client Job Shadow (Sony A7siii)","Jono and Jason"],
["C5O353fpPwM","CapCut Desktop Tutorial for Beginners (PC & Mac, Step-by-Step)","Justin Brown - Primal Video"],
["_5GWhkr6EUo","Complete guide to Metricool! | 2026 Social Media Management Tool","Jade Beason"],
["ld-jvBATmGA","What to Charge for Social Media Management Packages","Latasha James"]],
"DM Automation Setup":[
["a4QDpAYEh1Q","The Instagram DM Strategy That Got Me Over 6,300 New Leads & $440K In Sales","Alex Cattoni"],
["lnmfi-Td6dw","What Is Manychat? How DM Automation Boosts Instagram 10X","Build Your Tribe"],
["aGqK67lXw6M","Create Your First Manychat Automation (step-by-step tutorial) 💬 Manychat Basics Ep. 2","Manychat"],
["dX7-ojw2Tzo","How To Get Clients With Instagram (3 Cold Outreach Methods)","Tyson 4D"],
["qfA0RkYube8","How To Price Your Services To Make MORE Money & Give MORE Value (Masterclass 3/5)","The Futur"]],
"AI Product Photography":[
["l1nEDRhYK2Y","How to Build a Brand From Scratch With AI – Step 2: The AI Product Photoshoot by Dreamina Octo","Jon Law "],
["3W1VhiKLNp4","Master Higgsfield AI in 20 Minutes (Beginner Tutorial)","Metics Media"],
["ZaAmV0vk20w","What's a good image size to use for your Shopify store?","Christopher Dodd - Shopify Developer"],
["881Dr4lMey4","How To Write Killer Cold Emails That GUARANTEE Responses (45.8% Reply Rate?!)","Alex Berman"],
["UQEn-ku1oYU","Brutally Honest Advice About Productized Services in 14 Minutes","Greg Hickman"]],
"SEO Affiliate Blog":[
["iccsLJmylJQ","How to Find the Perfect Niche for an Affiliate Marketing Site [2.2]","Ahrefs"],
["lZ38LexlJTA","How to dominate SEO & AI Search results in 2026 (Beginner Semrush Tutorial with AI Agent support)","Sonny Sangha"],
["Ns6sfNYHYjc","Hostinger Wordpress Tutorial 2026 - Full Website Setup Guide","Metics Media"],
["Nvid7H4H8mk","How to Use Surfer SEO in 2026 (Full Tutorial: Google + AI Search)","Surfer Academy"],
["TaHDsr6-3hs","Pinterest for Dummies | the 101 on Pinterest Marketing","Simple Pin Media"]],
"AI Avatar Video Studio":[
["YrCK9LJXUs8","Synthesia AI Tutorial For Beginners 2026 (Step-By-Step)","Simon Crowe"],
["yKhZb4Ny_I0","Make the BEST AI Avatar of Yourself in 2026 (Full HeyGen Walkthrough)","HeyGen"],
["1GJrI55wuR8","How to Make an Animated LOWER THIRD - Easy  & Quick Canva Tutorial","Design with Canva"],
["HnkcdsQMVB0","How I Actually Get Clients for My Video Production Company","Outlands Media Group"],
["aIpeSnD7T2w","How to Dub Videos into 130 Languages Automatically (with Lip-sync)","Synthesia"]],
"TikTok Live Selling":[
["8e_LIn-qvIQ","The 6 Best Products To Sell On TikTok Shop Right Now In 2026","Abundance"],
["EcWAHB26DHI","How To Stream On TikTok LIVE With Streamlabs - Complete Tutorial For Beginners","TT LIVE With Harry"],
["O39Eec76XZ8","How To Sell On TikTok Shop In 10 Minutes","Travis Marziani"],
["_M9_HcoYIkY","How to Succeed with TikTok Live Selling in 2026","Shannon Jean"],
["s8aXWmwggBg","How to Become a TikTok Live Host Brands Actually Hire","JoinBrands for Brands"]],
"Paid Live Workshops":[
["MFNsVDtNtqU","steal my monthly workshop system (part 1): how to choose a workshop topic that converts","Your Content Empire"],
["Slr6iP5roLU","Gamma AI Tutorial: Create Presentations with AI","Kevin Stratvert"],
["59zZAfmdlxk","ConvertKit Automated Email Sequence Tutorial 2023","TheFigCo"],
["Pggy3lpTxmM","How to use the Tella Screen Recorder (2026 Update)","Shannah Albert"],
["-0mJv2cSKHM","Stan Store Success Series with Professor T | How to set up Digital Downloads","Stan For Creators"]],
"Pitch Deck Studio":[
["uuxnzuH3XiM","Airbnb's First Pitch Deck (Teardown + Redesign) - Startups 101","Slidebean"],
["SB16xgtFmco","How to Make a Pitch Deck for Investors - Startups 101","Slidebean"],
["lmb7pDgas0Q","🚀 How to Create a Winning Pitch Deck with Canva | Step by Step Pitch Deck Design Tutorial","Genius Junkie"],
["f4INGRluDAU","Upwork Proposals: 8 Golden Rules for Writing Upwork Cover Letters to Get Top-Level Jobs","Evan Fisher"],
["_C_5H7gZy2E","When Should You Charge for Rush Fees as a Freelancer","Michael Janda"]],
"AI Automation Agency":[
["E0dpx80h9uo","The #1 AI Automation Agency Niche for 2025","Liam Ottley"],
["YY-egxTQirA","n8n Full Course – Architect Scalable AI Automations from Scratch","freeCodeCamp.org"],
["xKOMNXjDW04","How to Connect Claude to 3,000+ Apps With Make.com","Jon Law "],
["j5uPj9A7zlE","Alex Hormozi's Cold Email Strategy for 2026","Instantly"],
["wIcw0T9NhZM","How to Price AI Workflows (Without Losing Clients)","Nate Herk | AI Automation"]],
"AI Chatbot Agency":[
["g_Q15Ibn3Iw","5 Industries Desperately Paying for AI Automation (2025)","Nick Saraev"],
["1Fn-ajfdQ0Y","Get Started with Voiceflow (2026)","Voiceflow"],
["lnmfi-Td6dw","What Is Manychat? How DM Automation Boosts Instagram 10X","Build Your Tribe"],
["H4___Al5PRA","How to Sell AI Chatbots to Local Businesses (Copy This System)","The Savvy Couple - Kelan & Brittany "],
["kChb6HrYOeE","The NEW Way to Price Your AI Automation Services","Nick Saraev"]],
"AI Phone Agent Agency":[
["n6uFlo60J3E","8 AI Agency Niches That ACTUALLY Pay in 2026 (With PROOF)","Michele Torti"],
["PgrkNMNc_Cw","Retell AI Review (2026): Create AI Voice Agents in Under 10 Minutes","Daniel | Tech & Data"],
["p1-hyWbDxz4","How to Use Retell AI (2026) — Turn Calls Into CRM-Ready Lead Records","Dan - Smart Tutorials"],
["9KpagDBDl7I","This AI Demo Sells Your Service Before You Pitch (FREE Voice Agent)","GHL Wizard"],
["FOgJNbTjHMY","How to Price ANY AI Voice Agent in 2026","Tech Tomlet"]],
"Cold Email Lead Gen":[
["RRQjMznVW_k","How To Pick A Niche For Your Lead Generation Agency (find unsaturated markets with this process)","Leevi Eerola"],
["q46H-CrflZM","Apollo.io Tutorial 2026: How To Master Apollo.io For Beginners","Lucas Bright"],
["TG7ZAHD5_ck","UPDATE: Cold Email Setup Just Changed (Do This Now)","Lead Gen Jay"],
["881Dr4lMey4","How To Write Killer Cold Emails That GUARANTEE Responses (45.8% Reply Rate?!)","Alex Berman"],
["B6M6968u10c","Pay Per Lead vs Pay Per Appointment for Lead Gen Agency","Ruben Frederic"]],
"Vibe-Coded Micro-SaaS":[
["x9TFKNgaDjo","How I Find App Ideas People Will Actually Pay For!!","SJCodes"],
["KEAYPqQG2-M","$13B Lovable Co-Founder: Build a Profitable AI Product From Scratch in 30 Minutes","Silicon Valley Girl"],
["ag7HXbgJtuk","The EASY way to set recurring payments (Stripe subscriptions)","Marc Lou"],
["S8Rm1sgUqEs","Why aren't you building in public?","Starter Story Build"],
["6IRnhjJ5vdU","How to Launch a SaaS Affiliate Program | Full Rewardful Demo","Rewardful"]],
"No-Code App Studio":[
["KfKpmV9uFx4","How to Pick a Profitable Niche for Your Creative Agency","The Futur"],
["KGgXwVuqG9g","How to Vibe Code an App in 2026 (Step-by-Step Softr Tutorial)","Kevin Stratvert"],
["CLutx-rqGgc","Make.com Tutorial for Beginners 2026 (Full Guide)","Metics Media"],
["UQEn-ku1oYU","Brutally Honest Advice About Productized Services in 14 Minutes","Greg Hickman"],
["XUXERSYHQLs","How To Upsell Maintenance Plans In Your Web Design Agency","Abou Toure"]],
"DTC Shopify Brand":[
["BjsTbaZlnVo","5 Tips to Find a Winning Product","Davie Fogarty"],
["CwI1hvi-Zgc","How to Design a Shopify Store for a Clothing Brand (2026)","Metics Media"],
["3W1VhiKLNp4","Master Higgsfield AI in 20 Minutes (Beginner Tutorial)","Metics Media"],
["qQiST5tNaI8","How to Set Up Email Marketing for Shopify Masterclass (Klaviyo Tutorial)","George Vlasyev"],
["aqbxvIzTkOM","How Seeding 1,000 Products to Influencers Generated $100M in Sales","Common Thread Collective"]],
"Ad Creative Agency":[
["KsVuc6RQ1L8","How I'd become a $150k creative strategist in 2026 (starting from zero)","Dara Denney"],
["kFKpcCHkuPI","I Made An AI Commercial For a Delivery Brand From Scratch (Full Tutorial)","Higgsfield AI"],
["9mUwsvSK0NY","NEW Way To Test Facebook Ads!","Ben Heath"],
["aqJ7s5NsdWc","How to Build a Notion Client Portal with Page-Level Permissions (2026) | Step-by-Step Tutorial","The Organized Notebook"],
["ivKnj9ffcmE","How To Charge For Design—Value Based Pricing","The Futur"]],
"Theme Page Network":[
["Nr4d-8X8AyI","How To Build A $100,000 Theme Page Business On Instagram","Luke Gosseling"],
["lxMQFiCWRso","How I Run 20 Faceless Instagram Pages At Once (just copy me)","Luke Gosseling"],
["C5O353fpPwM","CapCut Desktop Tutorial for Beginners (PC & Mac, Step-by-Step)","Justin Brown - Primal Video"],
["a4QDpAYEh1Q","The Instagram DM Strategy That Got Me Over 6,300 New Leads & $440K In Sales","Alex Cattoni"],
["jebi8qjcdyY","How to Get Brand Deals in 2027 (The New Playbook)","Think Media Podcast"]],
"White-Label CRM SaaS":[
["RB6WMMoZU6A","The Truth About Starting GoHighLevel SaaS Business in 2026","Pavlo"],
["-xTJ1Ey7n1Y","✅ GoHighLevel Snapshots Tutorial | Full GHL Snapshots Guide (Updated 2026)","ImminentHD"],
["1i4O3DZIHcY","How To Use Maia AI In Make.com — Automate Anything (Even If You're New)","TheHiTechNomad"],
["kDt9J3oinVs","How I Send 3,000+ Cold Emails Every Day Using Instantly AI (Full Setup)","Jordan Platten"],
["ajuanj379D8","The Easiest GoHighLevel SaaS Offer to Sell (750 Clients in 2 Years)","ItsKeaton"]],
"AI Music Video Studio":[
["BKDrtzJktO0","Suno v6 + Seedance 2.5 is NUTS at Making AI Music Videos","Dan Kieft"],
["1BzzdY-nK9A","How I Get Perfect AI Realism in Every Shot (3 Steps)","Higgsfield AI"],
["gtXXx0lHddE","How to Color Grade in CapCut for Beginners!","The Dennis Adekunle"],
["5kgT0CP26Os","How to Get Clients Starting from 0 (Guide for Beginner Videographers)","Jono and Jason"],
["EVFk72HGq3g","The SECRET to Pricing Yourself as a Video Editor","Joseph | Video Editing"]],
"Programmatic SEO Sites":[
["fHkXF9VdXTU","How to Get $1 Million Web Traffic per Month Using Programmatic SEO (Step-by-Step Guide)","Rob Liu Athena VC"],
["SRirPYXg8JY","Learn Airtable FAST (Beginner Tutorial in 15 Minutes)","Automation Helpers"],
["kiV6MEHTx9Y","Webflow CMS with MCP & Claude","Webflow"],
["lZ38LexlJTA","How to dominate SEO & AI Search results in 2026 (Beginner Semrush Tutorial with AI Agent support)","Sonny Sangha"],
["2dBXQottAD8","How to Monetize Your Directory Website (Even If You Have ZERO Traffic!)","Connor Finlayson"]],
"Cohort-Based Course":[
["hHhBiDTFCNw","How To Create Your First WEBINAR: The Fast and Easy Way","Learn With Shopify"],
["oTQPxPFROck","How to Build a LEGIT Online Course (Works in 2026)","Alex Hormozi","link"],
["Iih1MXUsCWE","Riverside Walkthrough: From Studio to Publish - Everything You Need to Know","Riverside"],
["Sg8Rbicc6eI","the stupidly simple way I sell my online courses (just 7 emails)","Gillian Perkins"],
["gIw-PBNXWgE","How Do I Raise Prices Without Losing Clients?","The Futur"]],
"Chrome Extension Biz":[
["ty9ZcimL6VE","How I Built It: $20K/Month Chrome Extension","Starter Story"],
["5lNHx6IC8Fc","Do this to build a $100k/mo chrome extension using AI (Cursor AI, Claude)","Greg Isenberg"],
["BDrEB0S1YZg","Framer Tutorial: For Beginners (New 2026)","Ryan Hayward"],
["APyR9lTFVhI","How to Make SaaS Explainer Videos with AI (Full Guide)","Thomas Creates"],
["6IRnhjJ5vdU","How to Launch a SaaS Affiliate Program | Full Rewardful Demo","Rewardful"]],
"Podcast Production Agency":[
["kYPWhKCXMsY","B2B Podcast Lead Generation Strategy (And 5 Mistakes To Avoid) - 2026 Guide","Aqil Jannaty"],
["SPcbpvD5hjA","How to Use Riverside: Beginner Walkthrough for Podcasts and Videos","Justin Brown - Primal Video"],
["J7FeTu4vQrA","Notion Podcast Build Tutorial (Organise Your Show Like a Pro)","Productive Setups"],
["k6KvIidRsFY","How to Get Clients in 2026: The Complete Outreach Guide","Nafay 3D"],
["UQEn-ku1oYU","Brutally Honest Advice About Productized Services in 14 Minutes","Greg Hickman"]],
"Framer Template Store":[
["tH5WXW3BC9A","How I Made $2,000 in 30 Days Selling Framer Templates (Step-By-Step)","Hamza Ehsan"],
["BDrEB0S1YZg","Framer Tutorial: For Beginners (New 2026)","Ryan Hayward"],
["18cCAKTjloU","Ep 8: Submitting Your Template on the Framer Marketplace","Ramish"],
["-21cDzIwuXM","How To Grow On X/Twitter In 2026 (Full Guide)","Jacob C. Edmunds"],
["d28TNXFyWU8","HOW TO: sell framer templates (and get rich)","Tinkerdom"]],
"AI Micro-Drama Studio":[
["HaQb4jabtKM","Why China’s 2-Minute Micro Dramas Are Poised To Take Over The U.S.","CNBC"],
["KYm0ecWASs8","How to Make Micro Dramas Better than 99% of People","Creating with Conor"],
["cBxKZcalwkM","How We Made an AI Short Drama That Looks Like a Real Movie","Higgsfield AI"],
["X0tQVWzfXF4","Capcut Advance Editing Tutorial | Full Course","RedGs"],
["Bo3Mmln7paI","Micro Drama Explained: Why Short Drama Apps Are Making Creators Rich","TellyCast"]],
"Viral Consumer App":[
["x9TFKNgaDjo","How I Find App Ideas People Will Actually Pay For!!","SJCodes"],
["Tv8mLrLtyxo","Cursor 3.0 - Full Course for Beginners","Tech With Tim"],
["9ypqs_2fAl8","We Studied 2,995 Paywalls. Here’s What Actually Converts.","Mobbin"],
["n_EyIK5eSWY","I Made This VIRAL AI Ad in 15 Min (Claude + Arcads Tutorial)","Fraser Cottrell"],
["qGIWJBw1dyU","How these $100K/mo apps actually get users (New Strategy)","Jason Lee"]],
"Vertical AI Agent SaaS":[
["ASABxNenD_U","Vertical AI Agents Could Be 10X Bigger Than SaaS","Y Combinator"],
["xl7Y49yLPDs","n8n Tutorial for Beginners in 2026: How to Build AI Agents","Youri van Hofwegen"],
["Tv8mLrLtyxo","Cursor 3.0 - Full Course for Beginners","Tech With Tim"],
["4hjiRmgmHiU","How To Price For B2B | Startup School","Y Combinator"],
["6IRnhjJ5vdU","How to Launch a SaaS Affiliate Program | Full Rewardful Demo","Rewardful"]],
"Creator Product Brand":[
["LvHDT0ZxSmw","Launch A Physical Product Brand The Right Way","Alex Hormozi","link"],
["L05VyO_q7CU","How To Find A Good And Reliable Manufacturer Or Supplier For Your Product Idea","Learn With Shopify"],
["HsMGvW2TE64","How to Build a Full Shopify Store using AI (Claude Code)","Metics Media"],
["eea_h19WF00","How to Create 30 Days of Content in under 60 Minutes Using AI (Claude + Canva)","Modern Millie"],
["qMhvaSBJCaU","How to Use Klaviyo (2026) — Build a Full Email Campaign in One Flow","Dan - Smart Tutorials"]],
"Faceless Media Company":[
["jGfHEMnYHAk","If I Wanted To Scale Multiple YouTube Channels In 2026, I'd Do This (Full Course)","Deven Seenath"],
["RK_CumeRnA8","How to Find & Hire Video Editors on Any Budget!","Think Media"],
["Yt0lBuR99H8","How to Start a Faceless YouTube Channel with InVideo AI (Full Guide)","AI Captain"],
["gSI1O2mVNR0","Beehiiv Tutorial for Beginners 2026  Complete Guide to Start & Grow Your Newsletter","TechoPedia"],
["6NmoWvkOHHQ","How to Get Sponsored on YouTube","Nate Curtiss"]],
"Virtual Talent Agency":[
["7MBj65glXCA","EXACTLY How to Make a Realistic AI Influencer","Roboverse"],
["Q2vLbqB_mww","How to Create Viral AI Influencers With Higgsfield AI (Step-By-Step Guide)","AI Master"],
["-pF07y2xbUI","How To Grow an AI Influencer Instagram FAST (From ZERO Followers)","Pepe"],
["4NCBMHZQnFQ","7 Lessons from $500k in Brand Deals | collaboration tips for content creators","Modern Millie"],
["DNAKnhyey10","How to Launch an AI Influencer Business With Fanvue (Step-by-Step)","Blog With Ben"]],
"Online Academy":[
["oTQPxPFROck","How to Build a LEGIT Online Course (Works in 2026)","Alex Hormozi","link"],
["xY1meI6xxYE","I Turned My Online Course Into a Community (Here's How)","Ryan Robinson"],
["SPcbpvD5hjA","How to Use Riverside: Beginner Walkthrough for Podcasts and Videos","Justin Brown - Primal Video"],
["ZBlQppu3vK4","✅ The ONLY GoHighLevel Tutorial You Need 2026: How to Use High Level Better than 99% of People","Senad"],
["8rx0OQy1a2s","Helping an Online Coaching Business Get to $50M/Year","MoreMozi"]],
"Affiliate Funnel Media":[
["N7nyWQc6E1c","13 Best Affiliate Programs You NEED to Join in 2026 (High Paying for Beginners)","Adam Enfroy"],
["Q0fqmpUDcDQ","Systeme.io Affiliate Funnel Tutorial ✅ Full Setup [2026]","Funnel Scene"],
["3W1VhiKLNp4","Master Higgsfield AI in 20 Minutes (Beginner Tutorial)","Metics Media"],
["h839wnSKZXs","Facebook Ads Tutorial - 2026 Full Guide for Beginners","Davie Fogarty Mentors"],
["rBD9xJswb5k","How to Scale Facebook Ads on a Low Budget (Post-Andromeda)","Sergio C"]]
};
// search query used when a step has no curated pick, and for the "more like this" link
const videoQuery=(b,j)=>{const s=b[7][j],k=b[8].find(k=>s.includes(T[k][0]));
  return k?T[k][0]+" tutorial "+b[0].toLowerCase():b[0]+" "+s.split(/[.:]|, | such as /)[0].toLowerCase()};
const ytSearch=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q)+"&sp=EgIQAQ%253D%253D";
