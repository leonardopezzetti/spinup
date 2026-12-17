/* ══ One-time code ════════════════════════════════════════
   "One-time code" from Bencho, MIT licensed (bencho.dev/licence), moved from React to plain JavaScript for Spinup.
   What differs from the original: the cell count is free (Supabase sends 8 digits), the cells shrink on narrow phones,
   and the answer comes from the server (onFull) instead of a demo knob, so the capsule does not reopen.

   Small cells and a caret. Digits rise into their cells;
   a right code draws the cells together until they fuse into
   one capsule that says so, and a wrong one sends a shiver
   down the row and drains the digits out.

   ── MANY CELLS, ONE FIELD ───────────────────────────────
   Real inputs, one per digit, break paste, autofill from the
   notification, backspace and screen readers. So there is one
   invisible input over the row and the cells are drawn
   underneath it.

   ── THE MERGE IS THE GOO'S ──────────────────────────────
   The cells sit under a blur-and-threshold filter, far enough
   apart that it never bridges them. Verifying slides them to
   the middle while a capsule grows out of the same point: as
   they close, the filter joins them, and what is left is one
   shape. Nobody draws the in-between — it is the filter
   deciding when two things are close enough to be one.

   Use:  OneTimeCode(element, { length, corner, onFull })
   onFull(code) runs when the row is full and resolves to
     "ok"    right code: fuse, then the promise of done() resolves
     "no"    wrong code: shiver and empty the row
     "keep"  could not check (offline…): leave the digits as they are */
const OneTimeCode = (() => {
  /* ── what the goo can and cannot do ──────────────────────
     This is feGaussianBlur + feColorMatrix, not a shader. The
     matrix multiplies alpha by `cut` and subtracts half of it,
     so alpha below 0.5 lands on zero and everything above 0.536
     is fully opaque. That hard edge is what fuses nearby shapes
     into one blob — and it is also why this must never touch
     text: glyph antialiasing lives entirely below 0.5, so type
     under this filter loses its edges and then itself.

     The id CANNOT be a literal: duplicate SVG ids do not scope,
     they collide, so each mount gets its own number. */
  let mounts = 0;
  const gooSvg = (id, blur, cut) => `<svg class="liq-defs" aria-hidden="true" focusable="false"><defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="smear"/><feColorMatrix in="smear" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${cut} ${-(cut / 2)}"/></filter></defs></svg>`;

  /* how long a cell takes to swell and settle when a digit lands */
  const POP_MS = 260;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

  /* a cell, and the air between two */
  const W_MAX = 36, H = 44, G = 7;
  /* the capsule a right code becomes */
  const CAP = 128;
  /* ── the merge is a SPRING, not a tween ─────────────────
     It was a 560ms ease-in-out, which arrived and stopped. A
     spring a little under critical lets the capsule run past its
     size and come back — stretching long and thin on the way out
     and settling round — which is what makes the fuse read as
     liquid rather than as boxes sliding. Per frame at 60Hz, from
     a stiffness and a damping ratio. */
  const MERGE = (() => { const k = 0.075, zeta = 0.42; return { k, d: 1 - 2 * zeta * Math.sqrt(k) }; })();
  const SHAKE_MS = 620;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  return (host, { length: n = 8, corner = 12, onFull }) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches, r = clamp(corner, 0, H / 2);
    const id = "goo-otp-" + (++mounts), cells = Array.from({ length: n });
    host.innerHTML = `<div class="otp" data-phase="type"><div class="otp-row">
      <div class="otp-goo" aria-hidden="true">${cells.map(() => '<span class="otp-cell"></span>').join("")}<span class="otp-cell"></span></div>
      ${cells.map(() => '<span class="otp-slot" aria-hidden="true"></span>').join("")}
      <i class="otp-caret" data-on="false"></i>
      <span class="otp-ok" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Verified</span>
      <input class="otp-field" name="code" inputmode="numeric" autocomplete="one-time-code" data-1p-ignore data-lpignore="true" data-bwignore data-form-type="other" aria-label="${n}-digit code" spellcheck="false">
    </div>${gooSvg(id, 3, 24)}</div>`;      // data-1p-ignore and friends: a code box is not a login, keep the password managers' badges out of it
    const root = host.firstChild, $ = s => root.querySelector(s), row = $(".otp-row"), input = $(".otp-field"), caretEl = $(".otp-caret"), okEl = $(".otp-ok");
    const all = [...root.querySelectorAll(".otp-cell")], cap = all.pop(), slots = [...root.querySelectorAll(".otp-slot")];
    if (!still) $(".otp-goo").style.filter = `url(#${id})`;

    let code = "", phase = "type", focus = false, W = W_MAX, rowW = 0, raf = 0, shook = -1e9;
    const caret = { x: W / 2, v: 0 }, popAt = [], merge = { m: 0, v: 0, to: 0 };
    const setPhase = p => { phase = root.dataset.phase = p; };

    /* full-size cells where they fit, narrower ones on a small phone */
    const measure = () => {
      W = Math.min(W_MAX, Math.floor((host.clientWidth - (n - 1) * G) / n * 10) / 10); rowW = n * W + (n - 1) * G;
      row.style.width = rowW + "px"; row.style.height = H + "px";
      all.concat(slots).forEach(e => e.style.width = W + "px");
      caret.x = Math.min(code.length, n - 1) * (W + G) + W / 2;
    };

    /* ── where everything is this frame ──────────────────────── */
    const draw = now => {
      /* the raw spring runs past 0 and 1; the cells' travel is
         clamped to it, and only the capsule is allowed to take the
         overshoot, as a stretch */
      const raw = merge.m, m = clamp(raw, 0, 1), mid = (rowW - W) / 2, since = now - shook;
      const shaking = phase === "no" && since < SHAKE_MS && !still;
      const shake = i => shaking ? 5 * Math.exp(-since / 190) * Math.sin((since / 1000) * Math.PI * 2 * 10 + i * 0.55) : 0;
      const cellX = i => mix(i * (W + G), mid, m) + shake(i);
      /* ── a digit arriving ─────────────────────────────────────
         The cell that takes it swells a touch and settles: up and
         back on one half-sine, four per cent at the top. Small on
         purpose — it is an acknowledgement, not an event. */
      const pop = i => { const u = popAt[i] === undefined ? 0 : (now - popAt[i]) / POP_MS; return u > 0 && u < 1 ? 1 + 0.04 * Math.sin(Math.PI * u) : 1; };
      /* checking: a soft wave of breath through the cells */
      const breath = i => {
        if (phase !== "check" || still) return pop(i);
        const u = ((now % 900) / 900) * (n + 2) - i;
        return 1 - 0.07 * (u > 0 && u < 2 ? Math.sin((u / 2) * Math.PI) : 0);
      };
      /* long and thin past its size, round again as it settles:
         width and height trade, so it reads as one soft thing */
      const over = Math.max(-0.12, raw - 1), capW = CAP * smooth(0.3, 1, m) * (1 + over * 0.9), capSy = 1 - over * 0.55;
      /* cells round off into the capsule's pill as they close in,
         so the two shapes agree by the time the goo joins them */
      const cellR = mix(r, H / 2, smooth(0.15, 0.7, m));
      all.forEach((c, i) => { c.style.borderRadius = cellR + "px"; c.style.transform = `translateX(${cellX(i).toFixed(2)}px) scale(${breath(i).toFixed(3)})`; });
      /* always a full pill — the capsule is a result, not a cell */
      cap.style.cssText = capW > 0.5 ? `width:${capW}px;border-radius:${H / 2}px;transform:translateX(${((rowW - capW) / 2).toFixed(2)}px) scaleY(${capSy.toFixed(3)})` : "display:none";
      slots.forEach((s, i) => {
        s.style.transform = `translateX(${cellX(i).toFixed(2)}px)`; s.style.opacity = 1 - smooth(0, 0.45, m);
        /* a wrong code drains right to left */
        const out = phase === "no" && !still ? smooth(0, 1, (since - 300 - (n - 1 - i) * 45) / 220) : 0, d = s.firstChild;
        if (d) { d.style.translate = `0 ${(out * 8).toFixed(2)}px`; d.style.opacity = 1 - out; }
      });
      /* the caret, stretched by its own speed */
      caretEl.dataset.on = phase === "type" && focus && code.length < n && m < 0.08;
      caretEl.style.transform = `translateX(${(caret.x - 1).toFixed(2)}px) scaleX(${(1 + Math.min(5, Math.abs(caret.v) * 0.9)).toFixed(3)})`;
      okEl.style.opacity = smooth(0.72, 1, m); okEl.style.scale = mix(0.92, 1, smooth(0.72, 1, m));
    };

    /* ── the one loop ────────────────────────────────────────
       Runs while something moves and stops itself after, so a
       row nobody is typing into costs nothing.

       Frames, not milliseconds. `dt` is expressed in sixtieths of
       a second and the damping is RAISED to it rather than
       multiplied by it, so a dropped frame decays the same amount
       of energy as the two frames it replaced. Multiplying is the
       version that makes a spring behave differently on a busy
       page, which is the hardest kind of bug to see. */
    const wake = () => {
      if (raf) return;
      let prev = 0;
      const tick = t => {
        if (!root.isConnected) { raf = 0; return; }
        const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1; prev = t;
        let busy = false;
        /* the caret, on a spring with a little give */
        const target = Math.min(code.length, n - 1) * (W + G) + W / 2;
        if (still) { caret.x = target; caret.v = 0; }
        else {
          caret.v += (target - caret.x) * 0.2 * dt; caret.v *= Math.pow(0.62, dt); caret.x += caret.v * dt;
          if (Math.abs(target - caret.x) < 0.05 && Math.abs(caret.v) < 0.05) { caret.x = target; caret.v = 0; } else busy = true;
        }
        /* the merge, sprung */
        if (merge.m !== merge.to || merge.v !== 0) {
          if (still) { merge.m = merge.to; merge.v = 0; }
          else {
            merge.v += (merge.to - merge.m) * MERGE.k * dt; merge.v *= Math.pow(MERGE.d, dt); merge.m += merge.v * dt;
            if (Math.abs(merge.to - merge.m) < 0.0008 && Math.abs(merge.v) < 0.0008) { merge.m = merge.to; merge.v = 0; } else busy = true;
          }
        }
        if (t - shook < SHAKE_MS + 200) busy = true;
        /* a cell still swelling from a digit keeps the loop alive, and so does an answer still on its way */
        if (popAt.some(at => t - at < POP_MS) || (phase === "check" && !still)) busy = true;
        draw(t);
        raf = busy ? requestAnimationFrame(tick) : 0;
      };
      raf = requestAnimationFrame(tick);
    };

    const write = next => {
      /* each new digit swells its cell — a paste runs along the row */
      if (!still && next.length > code.length) { const t0 = performance.now(); for (let i = code.length; i < next.length; i++) popAt[i] = t0 + (i - code.length) * 45; }
      slots.forEach((s, i) => { if (code[i] !== next[i]) { s.textContent = ""; if (next[i]) { const d = document.createElement("span"); d.className = "otp-digit"; d.textContent = next[i]; s.append(d); } } });
      code = next; input.value = next; wake();
    };
    /* full: a beat of checking, then the answer */
    const check = async () => {
      if (phase !== "type" || code.length < n) return;
      setPhase("check"); input.readOnly = true; wake();
      const [answer] = await Promise.all([Promise.resolve(onFull(code)).catch(() => "keep"), wait(still ? 0 : 420)]);
      if (!root.isConnected) return;
      if (answer === "ok") { setPhase("ok"); merge.to = 1; input.setAttribute("aria-label", "Verified"); input.blur(); wake(); return; }
      if (answer === "no") {
        setPhase("no"); shook = performance.now(); wake();
        await wait(still ? 300 : SHAKE_MS + n * 45 + 160); write("");
      }
      input.readOnly = false; setPhase("type"); wake();
    };
    input.oninput = () => { if (phase !== "type") { input.value = code; return; } write(input.value.replace(/\D/g, "").slice(0, n)); check(); };
    input.onfocus = () => { focus = true; wake(); }; input.onblur = () => { focus = false; wake(); };
    const resize = () => { if (!root.isConnected) return removeEventListener("resize", resize); measure(); wake(); };
    addEventListener("resize", resize);
    measure(); draw(performance.now());
    /* check: try again with the digits already there · settle: how long the capsule needs to be read */
    return { focus: () => input.focus(), check, get value() { return code; }, settle: () => wait(still ? 500 : 1300) };
  };
})();
