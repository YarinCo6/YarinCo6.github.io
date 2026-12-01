/*
 * Home: the shopper journey (replaces the original "Smarter Retail at Scale" section).
 * Dec 2026, from deck slide 9 "From AI Search to In-Store Purchase". v2, "cinematic":
 *   - a dark, full-screen pinned scene; each of the 6 steps has its own real photo filling
 *     the screen (crossfade + a slow scroll-driven zoom),
 *   - one floating phone in 3D on top; its screen changes per step and it re-angles,
 *   - step 3: real product photos fly out of the phone; step 5: the phone becomes an AR
 *     window onto the aisle behind it ("Bay 22"); step 6: purchase confirmed burst.
 *   - no step numbers or rail: the phone shows the progress; each step is a title + one line.
 * Framed as "what your shopper experiences, powered by Agile" (Agile is the layer, not a
 * consumer app). After the pinned part: outcomes + CTA, then the "Learn more" dropdowns.
 * Photos: Unsplash (free license), stored locally in /assets/journey. Demo values (prices, distance, bay, times) are placeholders.
 * (The earlier iPad-chat version is in git history.)
 */
(function () {
  "use strict";

  const ORIG_TITLE = "Smarter Retail at Scale"; // heading of the original (hidden) bundle section
  const U = (name) => `/assets/journey/${name}.jpg`; // local copies of the Unsplash photos
  // Photos: Unsplash (free license), downloaded 2026-12-01. Source ids: drip 1758400826781-a350d02cda6e,
  // bench 1745426863308-308b92bff031, wall 1759200165738-6366977a73c6, aisle 1631856954655-966f97d809de,
  // bay 1631856954134-002e438b118c, pay 1647427017458-f6df91d046eb, faucet 1542855368-ca6ea825bca2,
  // wrench 1611288870280-4a322b8ec7ec, tools 1581166397057-235af2b3c6dd (images.unsplash.com/photo-<id>).
  const PH = { drip: "drip", bench: "bench", wall: "wall", aisle: "aisle", bay: "bay", pay: "pay", faucet: "faucet", wrench: "wrench", tools: "tools" };
  const ASK = "I want to fix a leaky faucet";
  const STEPS = [
    { t: "AI Search & Intent", d: "It starts with a problem, in the shopper’s own words.", e: "Project Intelligence", app: "AI assistant", bg: PH.drip, pos: "60% 50%" },
    { t: "Smart Guidance & Project Plan", d: "A step-by-step plan and exactly what it takes.", e: "Project Intelligence", app: "Project plan", bg: PH.bench, pos: "50% 50%" },
    { t: "Personalized Recommendations", d: "The right parts, from this retailer’s live catalog.", e: "Product & Basket Intelligence", app: "Recommended for you", bg: PH.wall, pos: "50% 40%" },
    { t: "Find the Nearest Store", d: "In stock, at the right price, 2.3 km away.", e: "Inventory & Pricing Intelligence", app: "Nearest store", bg: PH.aisle, pos: "50% 50%" },
    { t: "In-Store Navigation", d: "Straight to the right bay, in minutes.", e: "Store & Execution Intelligence", app: "In store", bg: PH.bay, pos: "30% 40%" },
    { t: "Smart Checkout & Purchase", d: "Paid in seconds. A sale the store can attribute.", e: "Execution Services", app: "Checkout", bg: PH.pay, pos: "50% 30%" },
  ];
  const PRODUCTS = [
    { n: "Chrome basin faucet", p: "$89", img: PH.faucet, r: "4.7" },
    { n: "Adjustable wrench", p: "$15", img: PH.wrench, r: "4.8" },
    { n: "Pliers & driver set", p: "$22", img: PH.tools, r: "4.6" },
  ];
  const OUTCOMES = [
    { t: "Intent-based commerce", d: "Shoppers ask for outcomes, in their own words", ic: "target", img: PH.drip, pos: "50% 45%" },
    { t: "Personalized recommendations", d: "The right parts for the job and the budget", ic: "user", img: PH.wall, pos: "50% 40%" },
    { t: "Seamless online-to-store", d: "From a chat to the right bay", ic: "store", img: PH.bay, pos: "25% 30%" },
    { t: "Bigger baskets & loyalty", d: "Whole projects in a single basket", ic: "chart", img: PH.bench, pos: "50% 50%" },
  ];
  const DETAILS = [
    ["AI understands intent", "A shopper asks for a project, mission or solution in natural language. The LLM manages the conversation and the intent."],
    ["Retail is fragmented", "Product data, prices, inventory and store operations sit inside disconnected retailer systems. Intent is not a SKU, and AI can inspire a purchase but cannot confidently complete the journey into a physical store."],
    ["Agile connects the two", "A unified interface turns retailer data into product discovery, complete baskets and purchase pathways. Agile supplies the retailer-specific facts, rules and commercial actions, so the same journey works in any AI assistant, the retailer's own app or in store."],
  ];

  const IC = {
    spark: '<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    up: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/><path d="M3 9h18"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  };
  const ic = (k, c = "") => `<svg class="jr-ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));

  // ---------- the six phone screens ----------
  const SCREENS = [
    `<div class="jr-s s1">
      <div class="jr-hello">${ic("spark")}<b>What are you working on?</b></div>
      <div class="jr-bub me">${ASK}</div>
      <div class="jr-ai"><span class="jr-dots"><i></i><i></i><i></i></span></div>
      <div class="jr-bub ai">Easy fix. I’ll build your plan, the parts and where to get them today.</div>
    </div>`,
    `<div class="jr-s s2">
      <div class="jr-hero-img" style="background-image:url('${U(PH.bench)}')"><span>${ic("clock")}~45 min · Easy</span></div>
      <ol class="jr-plan">
        <li><b>1</b>Shut off the water</li>
        <li><b>2</b>Remove the old faucet</li>
        <li><b>3</b>Install and seal the new one</li>
        <li><b>4</b>Turn on and test</li>
      </ol>
    </div>`,
    `<div class="jr-s s3">
      ${PRODUCTS.map((x) => `<div class="jr-prod"><img src="${U(x.img)}" alt="${x.n}" loading="lazy"><div><b>${x.n}</b><em>★ ${x.r}</em></div><strong>${x.p}</strong></div>`).join("")}
      <div class="jr-basket">${ic("cart")}<b>3 items · $126</b><span>Add all</span></div>
    </div>`,
    `<div class="jr-s s4">
      <svg class="jr-map" viewBox="0 0 260 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="260" height="340" class="bg"/>
        <path class="park" d="M150 30h80v70h-80z M20 220h70v70H20z"/>
        <path class="water" d="M0 300 C 60 280, 120 320, 260 290 L260 340 L0 340z"/>
        <path class="rd" d="M0 70H260 M0 170H260 M0 250H260 M60 0V340 M130 0V340 M205 0V340"/>
        <path class="rd sm" d="M0 120H260 M0 210H260 M95 0V340 M170 0V340"/>
        <path class="route" pathLength="1" d="M60 300 L60 170 L130 170 L130 70 L205 70 L205 44"/>
        <circle cx="60" cy="300" r="7" class="me"/>
        <g class="dest"><circle cx="205" cy="36" r="16"/><path d="M197 39l8-8 8 8v7h-16z"/></g>
      </svg>
      <div class="jr-eta"><b>2.3 km</b><span>~7 min</span></div>
      <div class="jr-stock">${ic("check")}3 of 3 in stock · Branch 4</div>
    </div>`,
    `<div class="jr-s s5">
      <div class="jr-cam" style="background-image:url('${U(PH.bay)}')"></div>
      <div class="jr-ar">${ic("up")}<b>Bay 22</b><span>Plumbing</span></div>
      <div class="jr-find">
        <img src="${U(PH.faucet)}" alt="">
        <div><b>Basin faucet</b><span>Shelf 3 · left side</span></div>
        <em>18 m</em>
      </div>
    </div>`,
    `<div class="jr-s s6">
      <div class="jr-burst"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="jr-ok">${ic("check")}</div>
      <b class="jr-ok-t">Purchase confirmed</b>
      <div class="jr-thumbs">${PRODUCTS.map((x) => `<img src="${U(x.img)}" alt="">`).join("")}</div>
      <div class="jr-rcpt">
        <div><span>Total</span><b>$126</b></div>
        <div><span>Store</span><b>Branch 4</b></div>
        <div><span>Checkout</span><b>42 sec</b></div>
      </div>
    </div>`,
  ];

  const accItem = (t, body) =>
    `<div class="ag-acc-item"><button class="ag-acc-btn" type="button" aria-expanded="false"><span>${t}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="ag-acc-panel"><div><p>${body}</p></div></div></div>`;

  const html = () => `<section class="ag-sec jr">
    <div class="ag-track"><div class="ag-sticky jr-stage">
      <div class="jr-bgs" aria-hidden="true">${STEPS.map((s, i) => `<div class="jr-bg b${i}${i === 0 ? " on" : ""}" style="background-image:url('${U(s.bg)}');background-position:${s.pos}"></div>`).join("")}</div>
      <div class="jr-shade" aria-hidden="true"></div>
      <div class="ag-wrap jr-in">
        <div class="jr-copy">
          <span class="jr-kick">Your shopper’s journey · powered by Agile</span>
          <div class="jr-steps">${STEPS.map((s, i) => `<div class="jr-step${i === 0 ? " on" : ""}"><h2 class="jr-h">${s.t}</h2><p>${s.d}</p></div>`).join("")}</div>
        </div>
        <div class="jr-phone-wrap" data-s="0">
          ${PRODUCTS.map((x, i) => `<div class="jr-fly f${i}"><img src="${U(x.img)}" alt=""><span>${x.p}</span></div>`).join("")}
          <div class="jr-phone"><div class="jr-screen">
            <div class="jr-bar"><span>9:41</span><i></i></div>
            <div class="jr-app">${STEPS.map((s, i) => `<b class="${i === 0 ? "on" : ""}">${s.app}</b>`).join("")}</div>
            <div class="jr-view">${SCREENS.map((h, i) => `<div class="jr-pane${i === 0 ? " on" : ""}">${h}</div>`).join("")}</div>
            <div class="jr-by">powered by <b>Agile</b></div>
          </div></div>
        </div>
      </div>
    </div></div>
    <div class="jr-end"><div class="ag-wrap">
      <div class="jr-end-head ag-rv">
        <span class="jr-kick">The result</span>
        <h2 class="jr-end-h">A smarter, easier, more personalized <span>DIY shopping experience</span></h2>
      </div>
      <div class="jr-tiles ag-rv">${OUTCOMES.map((o) => `<div class="jr-tile"><div class="jr-tile-img" style="background-image:url('${U(o.img)}');background-position:${o.pos}"></div><div class="jr-tile-t"><b>${o.t}</b><span>${o.d}</span></div></div>`).join("")}</div>
      <div class="jr-cta-row ag-rv"><a class="jr-cta" href="/contact">Bring it to your stores</a></div>
      <div class="jr-learn ag-rv">
        <span class="jr-learn-h">Learn more</span>
        <div class="jr-learn-row">${DETAILS.map(([t, b], i) => `<div class="jr-lc"><button type="button" class="jr-lc-btn" aria-expanded="false"><span class="jr-lc-logo" aria-hidden="true"></span><b>${t}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="jr-lc-panel"><div><p>${b}</p></div></div></div>`).join("")}</div>
      </div>
    </div></div>
  </section>`;

  // ---------- no orphan words inside the phone ----------
  const GLUE = ".jr-hello b, .jr-bub, .jr-plan li, .jr-prod b, .jr-basket b, .jr-eta span, .jr-stock, .jr-ar span, .jr-find b, .jr-find span, .jr-ok-t, .jr-hero-img span, .jr-end-h, .jr-tile-t span, .jr-lc-panel p, .jr-step p";
  function noOrphans(root) {
    root.querySelectorAll(GLUE).forEach((el) => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      for (let i = nodes.length - 1; i >= 0; i--) {
        const t = nodes[i].nodeValue.replace(/s+$/, ""), k = t.lastIndexOf(" ");
        if (k > 0) { nodes[i].nodeValue = t.slice(0, k) + " " + t.slice(k + 1); break; }
        if (t.trim()) break;
      }
    });
  }

  // ---------- mount / scroll ----------
  let host = null, sec = null, io = null, R = null, last = -1;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mount() {
    host.innerHTML = html();
    noOrphans(host);
    requestAnimationFrame(sizeLearn);
    const q = (s) => [...host.querySelectorAll(s)];
    R = { track: host.querySelector(".ag-track"), steps: q(".jr-step"), panes: q(".jr-pane"), apps: q(".jr-app b"), bgs: q(".jr-bg"), wrap: host.querySelector(".jr-phone-wrap") };
    last = -1;
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ag-in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    host.querySelectorAll(".ag-rv").forEach((el) => io.observe(el));
    host.querySelector(".jr-cta").addEventListener("click", (e) => {
      // SPA navigation through the site's own router (React Router listens to popstate)
      e.preventDefault(); history.pushState({}, "", "/contact"); dispatchEvent(new PopStateEvent("popstate")); scrollTo(0, 0);
    });
    tick();
  }

  function tick() {
    if (!R || !R.track.isConnected) return;
    const r = R.track.getBoundingClientRect(), span = r.height - innerHeight;
    const p = span > 0 ? clamp(-r.top / span) : 1;
    const f = seg(p, 0.02, 0.97) * 6, s = Math.min(5, Math.floor(f)), local = clamp(f - s);
    // slow zoom on the active photo, driven by scroll
    if (!reduced) R.bgs[s].style.transform = `scale(${(1.14 - 0.1 * local).toFixed(4)})`;
    if (s === last) return;
    last = s;
    R.steps.forEach((x, i) => x.classList.toggle("on", i === s));
    R.apps.forEach((x, i) => x.classList.toggle("on", i === s));
    R.bgs.forEach((x, i) => x.classList.toggle("on", i === s));
    R.panes.forEach((x, i) => { x.classList.toggle("on", i === s); x.classList.toggle("past", i < s); });
    R.wrap.dataset.s = String(s);
  }
  let raf = 0;
  const run = () => { if (raf) { raf = 0; tick(); } };
  const req = () => { if (!raf) { raf = requestAnimationFrame(run); setTimeout(run, 60); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", () => { last = -1; req(); });

  // the three "Learn more" cards open to the same size: every text gets the tallest one's height
  function sizeLearn() {
    if (!host) return;
    const ps = [...host.querySelectorAll(".jr-lc-panel p")];
    ps.forEach((p) => { p.style.minHeight = ""; });
    if (!matchMedia("(min-width: 761px)").matches) return;
    const h = Math.max(...ps.map((p) => p.offsetHeight));
    ps.forEach((p) => { p.style.minHeight = h + "px"; });
  }
  addEventListener("resize", () => sizeLearn());

  function onHostClick(e) {
    const lc = e.target.closest(".jr-lc-btn");
    if (lc) {
      // side by side (desktop/tablet) the three cards open and close together, at one shared height;
      // stacked (mobile) each card opens on its own
      const open = !lc.parentElement.classList.contains("open");
      const row = matchMedia("(min-width: 761px)").matches;
      const cards = row ? [...host.querySelectorAll(".jr-lc")] : [lc.parentElement];
      sizeLearn();
      cards.forEach((c) => { c.classList.toggle("open", open); c.querySelector(".jr-lc-btn").setAttribute("aria-expanded", open); });
      return;
    }
    const a = e.target.closest(".ag-acc-btn");
    if (a) { const open = a.parentElement.classList.toggle("open"); a.setAttribute("aria-expanded", open); }
  }

  const findSec = () => {
    const h = [...document.querySelectorAll("main section h2")].find((e) => e.textContent.trim() === ORIG_TITLE);
    return h ? h.closest("section") : null;
  };

  function ensure() {
    const onHome = location.pathname === "/" || location.pathname === "/index.html";
    if (!onHome) { if (host) { host.remove(); host = null; sec = null; R = null; } return; }
    const s = findSec();
    if (!s) return;
    if (s !== sec || !host || !host.isConnected) {
      if (host) host.remove();
      sec = s;
      sec.style.display = "none";
      host = document.createElement("div");
      host.id = "ag-scale";
      host.addEventListener("click", onHostClick);
      sec.after(host);
      mount();
    }
  }

  let pend = false;
  new MutationObserver(() => { if (!pend) { pend = true; setTimeout(() => { pend = false; ensure(); }, 30); } }).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
