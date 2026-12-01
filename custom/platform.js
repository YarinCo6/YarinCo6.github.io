/*
 * Deck-aligned platform blocks (Dec 2026, from "AGILE Investor Deck – New Direction, Nov 2026").
 * Home:
 *   A  (not shown since Dec 2026) "The future of commerce is agentic": 3 market stats + vision.
 *   B  after Live Assist   "One commerce layer. Many retailers. Any AI agent." 3-layer stack
 *                          (AI ecosystem / Agile platform / retailer systems) with data flowing.
 *   C  before the reports  "Why Agile wins": proof / speed / founder + the network flywheel.
 * Solutions:
 *   00 after the hero      "The platform": six intelligence engines + the same layer stack,
 *                          then a "Where it shows up" lead-in to chapters 01–03.
 * Layered on the compiled build like the other custom scripts. Port as components later.
 */
(function () {
  "use strict";
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const STATS = [
    { v: "+80%", t: "of purchases still happen on the store floor" },
    { v: "20%", t: "of digital commerce will run through AI-powered platforms by 2030" },
    { v: "$400B", t: "AI agents & LLM shopping market by 2030" },
  ];
  const ENGINES = [
    { t: "Project Intelligence", d: "Understands a task and translates it into shopping requirements." },
    { t: "Product Intelligence", d: "Normalizes products, attributes, alternatives and compatibility." },
    { t: "Basket Intelligence", d: "Builds complete baskets and calculates quantities." },
    { t: "Inventory Intelligence", d: "Checks availability by retailer and branch." },
    { t: "Pricing Intelligence", d: "Returns current prices, promotions and comparisons." },
    { t: "Store & Execution Intelligence", d: "Locates products, routes shoppers and connects to purchase." },
  ];
  const WHY = [
    { k: "Proof", t: "Paying in 4 worlds", d: "Grocery, health, electronics and DIY retailers, in 10 months." },
    { k: "Speed", t: "Zero hardware", d: "Runs on the phones, screens and carts a store already has. Live in weeks." },
    { k: "Founder", t: "Built and sold a retailer", d: "Shay Bejerano founded and ran Quik, Israel’s online supermarket." },
  ];
  const FLY = ["More retailers", "Better coverage", "More useful AI experiences", "More demand", "Stronger retailer economics"];

  // Dropdowns reuse the site-wide mechanism in collapse.js: [data-agt] toggles, [data-agc] panels.
  let uid = 0;
  const panel = (body, tag = "div", cls = "") => { const id = "plc" + ++uid; return [id, `<${tag} id="${id}" class="${cls}" data-agc="closed">${body}</${tag}>`]; };
  const more = (label, body, cls = "") => { const [id, p] = panel(body, "div", "pl-dd " + cls); return `<button type="button" class="ag-more pl-more" data-agt="1" data-lbl="${label}" aria-controls="${id}" aria-expanded="false"><span>${label}</span></button>${p}`; };
  const head = (tag, label, body, cls = "") => { const [id, p] = panel(body, "p"); return `<${tag} class="${cls}" data-agt="1" role="button" tabindex="0" aria-controls="${id}" aria-expanded="false">${label}</${tag}>${p}`; };

  const chips = (a) => a.map((x) => `<span>${esc(x)}</span>`).join("");
  const stack = () => `
    <div class="pl-stack" aria-label="Agile architecture">
      <div class="pl-layer top"><small>AI ecosystem</small><div class="pl-chips">${chips(["LLMs", "AI agents", "Commerce platforms"])}</div></div>
      <div class="pl-pipe" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="pl-layer mid"><small>Agile Commerce Intelligence Platform</small><div class="pl-chips">${chips(["API", "MCP", "Intelligence engines", "Execution services"])}</div><em>Normalize · Enrich · Authorize · Serve</em></div>
      <div class="pl-pipe up" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="pl-layer bot"><small>Retailer systems</small><div class="pl-chips">${chips(["Catalog", "PIM", "ERP", "Inventory", "Pricing", "POS"])}</div></div>
    </div>`;

  const blockA = () => `<section class="pl pl-agentic" id="pl-agentic"><div class="pl-wrap pl-rv">
    <span class="pl-eyebrow">The future of commerce is agentic</span>
    <h2 class="pl-h2">AI is becoming the new interface between consumers, brands and retailers</h2>
    <div class="pl-stats">${STATS.map((s) => `<div class="pl-stat"><b>${esc(s.v)}</b><span>${esc(s.t)}</span></div>`).join("")}</div>
    <div class="pl-vision">${more("Our vision", `<p>The commerce infrastructure layer that enables AI agents to discover, build full carts and act on physical retail.</p>`)}</div>
  </div></section>`;

  const blockB = () => `<section class="pl pl-layer-sec dark" id="pl-layer"><div class="pl-wrap pl-split pl-rv">
    <div class="pl-copy">
      <span class="pl-eyebrow">Under the hood</span>
      <h2 class="pl-h2">One commerce layer. Many retailers. Any&nbsp;<span class="g">AI&nbsp;agent.</span></h2>
      ${more("Learn more", `<p class="pl-sub">Agile standardizes retail intelligence and exposes it through APIs and AI-native interfaces.</p><p class="pl-note">Retailers retain control of their data, permissions, pricing and customer relationships.</p>`)}
    </div>
    ${stack()}
  </div></section>`;

  const blockC = () => `<section class="pl pl-why" id="pl-why"><div class="pl-wrap pl-rv">
    <span class="pl-eyebrow">Why Agile wins</span>
    <h2 class="pl-h2">Proof, speed and a founder who has done it&nbsp;before.</h2>
    <div class="pl-cards">${WHY.map((w) => `<div class="pl-card"><small>${esc(w.k)}</small>${head("h3", esc(w.t), esc(w.d))}</div>`).join("")}</div>
    <div class="pl-fly"><small>The moat is the commerce network</small><div>${FLY.map((f) => `<span>${esc(f)}</span>`).join("<i>→</i>")}</div></div>
  </div></section>`;

  const blockSolutions = () => `<section class="pl pl-sol" id="platform"><div class="pl-wrap pl-rv">
    <div class="pl-num">00</div>
    <span class="pl-eyebrow">The platform</span>
    <h2 class="pl-h2">Six intelligence engines turn intent into&nbsp;commerce</h2>
    <div class="pl-engines">${ENGINES.map((e, i) => `<div class="pl-engine"><b>0${i + 1}</b>${head("h3", esc(e.t), esc(e.d))}</div>`).join("")}</div>
    <div class="pl-after">${more("Learn more", `<p class="pl-sub">A reusable platform, not a bespoke integration project for every use case.</p><p class="pl-note dark-ink">The LLM manages conversation and intent. Agile supplies retailer-specific facts, rules and commercial actions.</p>`)}</div>
  </div></section>
  <section class="pl pl-layer-sec dark"><div class="pl-wrap pl-split pl-rv">
    <div class="pl-copy">
      <span class="pl-eyebrow">One layer</span>
      <h2 class="pl-h2">Many retailers. Any&nbsp;<span class="g">AI&nbsp;agent.</span></h2>
      ${more("Learn more", `<p class="pl-sub">Exposed through API and MCP to LLMs, AI agents and commerce platforms, and through Agile’s own surfaces in store and online.</p><p class="pl-note">Retailers retain control of their data, permissions, pricing and customer relationships.</p>`)}
    </div>
    ${stack()}
  </div></section>
  <section class="pl pl-surfaces"><div class="pl-wrap pl-rv">
    <span class="pl-eyebrow">Where it shows up</span>
    <h2 class="pl-h2">Zero hardware. The same layer on every&nbsp;surface.</h2>
    <div class="pl-after">${more("Read more", `<p class="pl-sub">Runs on the phones, screens and sites a retailer already has: for sales teams, in-store screens and online.</p>`)}</div>
  </div></section>`;

  // ---------- reveal ----------
  let io = null;
  function reveal(root) {
    if (!io) io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("pl-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    root.querySelectorAll(".pl-rv").forEach((el) => io.observe(el));
  }
  function insert(where, ref, html, id) {
    if (!ref || document.getElementById(id)) return;
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    const nodes = [...t.content.children];
    nodes.forEach((n) => n.setAttribute("data-pl", ""));
    if (where === "after") ref.after(...nodes); else ref.before(...nodes);
    nodes.forEach(reveal);
  }

  function ensure() {
    const path = location.pathname;
    const main = document.querySelector("main");
    if (!main) return;
    if (path === "/" || path === "/index.html") {
      // Dec 2026: the home page tells the slide-9 shopper journey; the market stats (block A),
      // the go-to-market band and the reports carousel are hidden to keep the focus.
      [...main.querySelectorAll("section h2")].forEach((h) => {
        const t = h.textContent.trim();
        if (t === "Win one vertical deeply, then replicate" || t === "Latest Business Reports") h.closest("section").style.display = "none";
      });
      const scale = document.getElementById("ag-scale");
      insert("after", scale, blockB(), "pl-layer");
      const rh = [...main.querySelectorAll("section h2")].find((e) => e.textContent.trim() === "Latest Business Reports");
      insert("before", rh && rh.closest("section"), blockC(), "pl-why");
    } else if (path === "/solutions") {
      const hero = document.querySelector("#ag-solutions .sp-hero, .sp .sp-hero");
      insert("after", hero, blockSolutions(), "platform");
    }
  }
  let t = 0;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(ensure, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
