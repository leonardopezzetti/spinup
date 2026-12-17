/* Spinup playbook template — behaviour shared by every playbook page.
   Page config comes from <body data-slug data-pdf data-checkout data-bundle>. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const body = document.body, slug = body.dataset.slug || "playbook";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let toastT;
  const toast = m => { const t = $("#toast"); if (!t) return; t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2000); };

  /* ---- locked or open: account.js has already decrypted the guide when this visitor bought it ---- */
  const qs = new URLSearchParams(location.search);
  body.classList.toggle("locked", body.dataset.access !== "full");
  if (body.dataset.access === "error") toast("Could not load your guide. Check the connection and reload.");
  // a locked table-of-contents entry leads to the offer box (its own section is not rendered while locked)
  document.addEventListener("click", e => {
    const a = e.target.closest(".toc a[data-lock]");
    if (a && body.classList.contains("locked")) { e.preventDefault(); const g = $(".gate-card"); if (g) g.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
  if (typeof pricing === "function") $$("[data-price]").forEach(e => e.textContent = pricing()[e.dataset.price]);
  /* ---- checkout: every [data-checkout="single|bundle"] and the unlock pop-up open checkout.html for this guide.
     The Stripe links are in checkout-links.js (written by tools/setup-stripe.mjs). ---- */
  const pay = plan => { location.href = "checkout.html?b=" + encodeURIComponent(slug) + "&plan=" + plan; };
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-checkout]");
    if (a && a !== body) { e.preventDefault(); pay(a.dataset.checkout); }
  });

  /* ---- YouTube picks: fills <div class="yt" data-step="N"> from VIDEOS / videoQuery in ../data.js ---- */
  const esc = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const biz = typeof B !== "undefined" && B.find(x => x[0] === body.dataset.biz);
  if (biz) $$(".yt[data-step]").forEach(el => {
    const j = +el.dataset.step, v = (VIDEOS[biz[0]] || [])[j], q = videoQuery(biz, j);
    el.innerHTML = '<div class="yt-h"><span>Watch on YouTube</span><small>' + (v ? "Hand-picked for this step" : "Search for this step") + '</small></div>' + (v
      ? '<a class="yt-card" href="https://www.youtube.com/watch?v=' + v[0] + '" target="_blank" rel="noopener" data-id="' + v[0] + '"><span class="yt-th"><img alt="" loading="lazy" src="https://i.ytimg.com/vi/' + v[0] + '/mqdefault.jpg"><i></i></span><span class="yt-tx"><b>' + esc(v[1]) + '</b><small>' + esc(v[2]) + ' · YouTube</small><em class="print-only">youtu.be/' + v[0] + '</em></span></a>'
      : '<a class="yt-card" href="' + ytSearch(q) + '" target="_blank" rel="noopener"><span class="yt-th"><i></i></span><span class="yt-tx"><b>Find a video for this step</b><small>Opens YouTube with the search “' + esc(q) + '”</small><em class="print-only">Search YouTube: ' + esc(q) + '</em></span></a>')
      + '<a class="yt-more" href="' + ytSearch(q) + '" target="_blank" rel="noopener">More videos like this ↗</a>';
    // play inline when served over http(s); a file:// page has no referrer, which YouTube embeds reject
    const card = $(".yt-card[data-id]", el);
    if (card) card.onclick = e => {
      if (v[3] === "link" || !location.protocol.startsWith("http") || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); el.classList.add("playing");
      card.outerHTML = '<div class="yt-card"><iframe allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/' + card.dataset.id + '?autoplay=1&rel=0"></iframe></div>';
    };
  });

  /* ---- AI prompts: fills <div class="ai" data-step="N"> (step prompt) and data-lib="N" (library prompt)
     from GUIDE in guide-content.js. [BRACKETS] are highlighted; the buttons copy or open the prompt pre-filled. ---- */
  const guide = biz && typeof GUIDE !== "undefined" && GUIDE[biz[0]];
  $$(".ai").forEach(el => {
    const t = guide && (el.dataset.step != null ? (guide.steps[+el.dataset.step] || {}).prompt : (guide.prompts[+el.dataset.lib] || {}).text);
    if (!t) { const h = el.previousElementSibling; if (h && h.tagName === "H3") h.remove(); el.remove(); return; }
    const q = encodeURIComponent(t);
    el.innerHTML = '<div class="script"><button class="copy">Copy</button><div class="lab">Prompt · paste into Claude or ChatGPT</div><pre>' +
      esc(t).replace(/\[[A-Z0-9][A-Z0-9 ,.'’\/&:+-]*\]/g, m => "<mark>" + m + "</mark>") +
      '</pre><div class="ai-go no-print"><a href="https://claude.ai/new?q=' + q + '" target="_blank" rel="noopener">Open in Claude ↗</a><a href="https://chatgpt.com/?q=' + q + '" target="_blank" rel="noopener">Open in ChatGPT ↗</a></div></div>';
  });

  /* ---- sponsors (SPONSORS in ../data.js): after the free step, labelled, left out of the PDF ---- */
  const ads = biz && typeof sponsorsFor === "function" ? sponsorsFor(biz[0]) : [];
  if (ads.length && $(".gated")) {
    const s = document.createElement("section"); s.className = "no-print"; s.id = "sponsor";
    s.innerHTML = '<div class="kicker" style="color:var(--mute);margin-bottom:10px">Sponsored</div><div class="stack">' + ads.map(a =>
      '<a class="toolbox" href="' + esc(a.url) + '" target="_blank" rel="noopener sponsored nofollow"><span class="lg" style="background:#15161a">' + (a.type === "video" ? "▶" : esc(a.name[0])) + '</span><div><b>' + esc(a.name) + '</b><small>' + esc(a.text) + '</small></div><em>' + (a.type === "video" ? "Watch on YouTube ↗" : "Open ↗") + '</em></a>').join("") +
      '</div><p style="font-size:13px;margin-top:10px">Paid placement. It is not part of the steps or of our recommended tools.</p>';
    $(".gated").before(s);
  }

  /* ---- real logos on the tool boxes; the letter stays when a logo does not load ---- */
  if (typeof T !== "undefined") $$(".toolbox .lg").forEach(l => {
    const box = l.closest(".toolbox"), t = Object.values(T).find(x => x[0] === ($("b", box) || {}).textContent);
    let d = t && t[1]; if (box.closest("#sponsor")) try { d = l.textContent === "▶" ? "" : new URL(box.href).hostname; } catch (e) {}
    if (!d) return;
    const i = new Image(); i.alt = ""; i.onload = () => { if (i.naturalWidth > 16) { l.classList.add("logo"); l.append(i); } }; i.src = iconOf(d, 128);
  });

  /* ---- unlock pop-up (.gate-card): the only pricing UI, built here so every guide gets the same offer ---- */
  (() => {
    const card = $(".gate-card"), gated = $(".gated"); if (!card || !gated) return;
    const P = typeof pricing === "function" ? pricing() : { single: 9, bundle: 49, launch: false, regular: {} };
    const was = k => P.launch && P.regular[k] > P[k] ? "<s>$" + P.regular[k] + "</s>" : "";
    const all = typeof B !== "undefined" ? B.length : 64, each = P.bundle / all;
    const save = all * P.single - P.bundle;
    const name = body.dataset.biz || ($(".cover h1") || {}).textContent || "this guide";
    const chapters = $$(".chapter"), locked = $$(".chapter", gated), free = chapters.length - locked.length;
    const word = /^step/i.test(($(".kicker", locked[0] || document) || {}).textContent || "") ? "step" : "chapter";
    const vids = biz ? VIDEOS[biz[0]] || [] : [];
    const lock = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';
    const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    const extras = $$("section:not(.chapter)", gated).length;
    card.innerHTML =
      '<div class="g-top"><div class="g-lock">' + lock.replace(/15/g, "19") + '</div><div class="g-seen">You have seen ' + free + ' of ' + chapters.length + ' ' + word + 's<div class="bar"><i style="transform:scaleX(' + (chapters.length ? free / chapters.length : 0) + ')"></i></div></div></div>' +
      '<h4>Don’t stop at ' + word + ' ' + free + '</h4>' +
      '<p>The next ' + locked.length + ' ' + word + 's of ' + esc(name) + ' are ready for you, each with its video, checklist and tools.</p>' +
      '<ul class="g-list">' + locked.map(c => {
        const n = chapters.indexOf(c), v = vids[n];
        return '<li>' + (v ? '<img alt="" loading="lazy" src="https://i.ytimg.com/vi/' + v[0] + '/default.jpg">' : '') + '<span>' + String(n + 1).padStart(2, "0") + '</span><b>' + esc(($("h2", c) || {}).textContent || "") + '</b>' + lock + '</li>';
      }).join("") + (extras ? '<li class="more">+ ' + (extras > 1 ? extras + " bonus sections" : "the toolkit") + ' and the printable PDF</li>' : '') + '</ul>' +
      (P.launch ? '<div class="offer"><span>Launch price</span><b data-countdown></b><small>then $' + P.regular.single + ' / $' + P.regular.bundle + '</small></div>' : '') +
      '<div class="plans" role="radiogroup" aria-label="Choose what to unlock">' +
        '<button class="plan" role="radio" data-plan="single" aria-checked="true"><i></i><b>This guide</b><small>' + esc(name) + '</small><em>' + was("single") + '$' + P.single + '</em></button>' +
        '<button class="plan" role="radio" data-plan="bundle" aria-checked="false"><span class="tag">Best value</span><i></i><b>All ' + all + ' guides</b><small>' + (each < 1 ? "Under $1 each" : "$" + each.toFixed(2) + " each") + '</small><em>' + was("bundle") + '$' + P.bundle + '</em>' + (save > 0 ? '<u>Save $' + save + ' vs one by one</u>' : '') + '</button>' +
      '</div>' +
      '<button class="cta" data-pay><span></span>' + arrow + '</button>' +
      '<small class="fine">One-time payment · Lifetime access · No subscription<br><a href="account.html">Already bought it? Sign in</a></small>';
    let plan = "single";
    const label = $(".cta span", card), text = () => plan === "single" ? "Unlock this guide · $" + P.single : "Unlock all " + all + " guides · $" + P.bundle;
    label.textContent = text();
    $$(".plan", card).forEach(b => b.onclick = () => {
      plan = b.dataset.plan; $$(".plan", card).forEach(x => x.setAttribute("aria-checked", String(x === b)));
      label.textContent = text(); label.classList.remove("pop"); void label.offsetWidth; label.classList.add("pop");
    });
    $("[data-pay]", card).onclick = () => pay(plan);

    /* sticky unlock bar: shows while the offer box is off screen (visitor view only) */
    const bar = document.createElement("div"); bar.className = "unlockbar visitor-only no-print";
    bar.innerHTML = '<span class="ub-l">' + lock + '<b>' + locked.length + ' ' + word + 's locked</b>' + (P.launch ? '<i>Launch price ends in <em data-countdown></em></i>' : '<i>One-time payment, lifetime access</i>') + '</span><button class="cta">Unlock from $' + P.single + arrow + '</button>';
    body.append(bar);
    $("button", bar).onclick = () => card.scrollIntoView({ behavior: "smooth", block: "center" });
    new IntersectionObserver(es => bar.classList.toggle("on", !es[0].isIntersecting && scrollY > 300)).observe(card);
    addEventListener("scroll", () => { if (scrollY <= 300) bar.classList.remove("on"); }, { passive: true });

    /* live countdown for the launch price; when it hits zero the page reloads onto the regular price */
    if (P.launch) { const run = () => { const t = countdown(P.ends); if (!t) return location.reload(); $$("[data-countdown]").forEach(e => e.textContent = t); }; run(); setInterval(run, 1000); }

    /* finishing every task of the free part nudges toward the next step */
    const freeBoxes = () => $$(".todo input").filter(i => !i.closest(".gated"));
    document.addEventListener("change", e => {
      if (!e.target.matches(".todo input") || !body.classList.contains("locked")) return;
      const f = freeBoxes(); if (f.length && f.every(i => i.checked)) { toast("Nice, " + word + " " + free + " is done. " + word[0].toUpperCase() + word.slice(1) + " " + (free + 1) + " is next."); bar.classList.add("on", "pulse"); setTimeout(() => bar.classList.remove("pulse"), 1600); }
    });
  })();

  /* ---- checklist with saved progress ---- */
  const boxes = $$('.todo input[type=checkbox]'), saved = store.get("spinup-pb-" + slug, {});
  const meter = () => {
    const n = boxes.filter(b => b.checked).length;
    $$("[data-done]").forEach(e => e.textContent = n + " of " + boxes.length);
    const bar = $(".bar i"); if (bar) bar.style.transform = "scaleX(" + (boxes.length ? n / boxes.length : 0) + ")";
  };
  boxes.forEach((b, i) => {
    b.checked = !!saved[i];
    b.onchange = () => { saved[i] = b.checked; saved.t = boxes.length; store.set("spinup-pb-" + slug, saved); meter(); };
  });
  meter();

  /* ---- copy buttons on scripts ---- */
  $$(".copy").forEach(btn => btn.onclick = () => {
    const txt = $("pre", btn.parentElement).innerText;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("Copied"), () => toast("Select the text and copy it manually"));
  });

  /* ---- video slots: add data-embed="https://…" to swap the poster for a player ---- */
  $$(".video").forEach(v => v.onclick = () => {
    if (v.dataset.embed) { v.innerHTML = '<iframe allow="autoplay; fullscreen" allowfullscreen src="' + v.dataset.embed + '"></iframe>'; }
    else toast("Video placeholder: add the lesson URL in data-embed");
  });

  /* ---- table of contents highlight ---- */
  // entries without a number get .nonum (the bento dock hides them)
  $$(".toc a").forEach(a => { const sp = $("span", a); if (!sp || !/[0-9a-z]/i.test(sp.textContent)) a.parentElement.classList.add("nonum"); });
  const links = $$(".toc a"), map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { links.forEach(l => l.classList.remove("on")); const a = map.get(e.target.id); if (a) a.classList.add("on"); }
  }), { rootMargin: "-20% 0px -70% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });

  /* ---- layouts: classic (default) · bento. Styles are in layouts.css ---- */
  const LAYOUTS = { classic: "Classic", bento: "Bento" };
  const pick = document.createElement("select"); pick.className = "lay"; pick.setAttribute("aria-label", "Layout");
  pick.innerHTML = Object.keys(LAYOUTS).map(k => '<option value="' + k + '">' + LAYOUTS[k] + '</option>').join("");
  const pdfBtn = $("[data-pdf-btn]"); if (pdfBtn) { pdfBtn.before(pick); if (typeof ACCOUNT !== "undefined") pdfBtn.after(ACCOUNT.button()); }

  const setLayout = l => {
    if (!LAYOUTS[l]) l = "classic";
    body.dataset.layout = l; pick.value = l; store.set("spinup-pb-layout", l);
  };
  pick.onchange = () => { setLayout(pick.value); scrollTo(0, 0); };
  setLayout(qs.get("layout") || store.get("spinup-pb-layout", "classic"));

  /* ---- money calculator ---- */
  const calc = $(".calc");
  if (calc) {
    const c = $("#cClients"), p = $("#cPrice"), cost = +calc.dataset.cost || 0, fmt = n => "$" + Math.round(n).toLocaleString("en-US");
    const run = () => {
      $("#vClients").textContent = c.value; $("#vPrice").textContent = fmt(+p.value);
      $("#oRev").textContent = fmt(c.value * p.value); $("#oNet").textContent = fmt(c.value * p.value - cost);
    };
    c.oninput = p.oninput = run; run();
  }

  /* ---- PDF: download the pre-rendered file; fall back to the print dialog ---- */
  $$("[data-pdf-btn]").forEach(b => b.onclick = e => {
    if (body.classList.contains("locked")) { e.preventDefault(); toast("Unlock the playbook to download the PDF"); return; }
    // the pre-rendered file is the classic layout; any other layout prints the page as shown
    if (!body.dataset.pdf || location.protocol === "file:" || body.dataset.layout !== "classic") { e.preventDefault(); window.print(); }
  });
})();
