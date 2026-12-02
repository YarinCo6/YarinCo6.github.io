/*
 * Deck-aligned platform blocks (Dec 2026, from "AGILE Investor Deck – New Direction, Nov 2026").
 * Home:
 *   A  (not shown since Dec 2026) "The future of commerce is agentic": 3 market stats + vision.
 *   B  after Live Assist   Retail media built around shopper intent, from a request to a full basket.
 *   C  after Retail Media  "Why Agile wins": a DIY project with proof and rollout details.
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
  const WHY = [
    { t: "Paying in 4 worlds", d: "Grocery, health, electronics and DIY retailers, in 10 months." },
    { t: "Zero hardware", d: "Runs on the phones, screens and carts a store already has. Live in weeks." },
    { t: "Built and sold a retailer", d: "Shay Bejerano founded and ran Quik, Israel’s online supermarket." },
  ];

  // Dropdowns reuse the site-wide mechanism in collapse.js: [data-agt] toggles, [data-agc] panels.
  let uid = 0;
  const panel = (body, tag = "div", cls = "") => { const id = "plc" + ++uid; return [id, `<${tag} id="${id}" class="${cls}" data-agc="closed">${body}</${tag}>`]; };
  const more = (label, body, cls = "") => { const [id, p] = panel(body, "div", "pl-dd " + cls); return `<button type="button" class="ag-more pl-more" data-agt="1" data-lbl="${label}" aria-controls="${id}" aria-expanded="false"><span>${label}</span></button>${p}`; };
  const blockA = () => `<section class="pl pl-agentic" id="pl-agentic"><div class="pl-wrap pl-rv">
    <span class="pl-eyebrow">The future of commerce is agentic</span>
    <h2 class="pl-h2">AI is becoming the new interface between consumers, brands and retailers</h2>
    <div class="pl-stats">${STATS.map((s) => `<div class="pl-stat"><b>${esc(s.v)}</b><span>${esc(s.t)}</span></div>`).join("")}</div>
    <div class="pl-vision">${more("Our vision", `<p>The commerce infrastructure layer that enables AI agents to discover, build full carts and act on physical retail.</p>`)}</div>
  </div></section>`;

  const blockB = () => `<section class="pl pl-retail-media dark" id="pl-layer"><div class="pl-wrap pl-split">
    <div class="pl-copy">
      <h2 class="pl-h2 pl-home-heading"><span class="g">Retail media</span> <br>built around shopper intent</h2>
      <p class="pl-sub">Agile builds a basket from your catalog and local stock, with room for relevant brands in the shopping list.</p>
      ${more("Learn more", `<p class="pl-sub">Shoppers can start by typing, speaking or taking a photo. Agile connects catalog, inventory, pricing and point-of-sale systems. API and MCP integrations give AI assistants and commerce platforms access to retailer-approved data.</p><p class="pl-note">Retailers retain control of their data, permissions, pricing and customer relationships.</p>`)}
    </div>
    <figure class="pl-basket-demo">
      <blockquote class="pl-basket-request">“I’m making stir-fry for four.”</blockquote>
      <div class="pl-basket-scene">
        <img class="pl-basket-photo" src="/assets/journey/grocery/retail-media-basket.jpg" alt="A shopping basket with rice noodles, broccoli, snap peas and a red pepper" width="1050" height="700" loading="lazy" decoding="async">
        <div class="pl-basket-bottle">
          <img src="/assets/journey/grocery/soy-sauce.png" alt="Soy sauce" width="192" height="192" loading="lazy" decoding="async">
        </div>
      </div>
    </figure>
  </div></section>`;

  const blockC = () => `<section class="pl pl-why" id="pl-why"><div class="pl-wrap pl-split">
    <div class="pl-why-copy">
      <span class="pl-eyebrow">Why Agile wins</span>
      <h2 class="pl-h2 pl-home-heading">The right parts for the job</h2>
      <p class="pl-sub">Turn a shopper’s project into a complete kit using the catalog and store systems you already have.</p>
      ${more("Learn more", `${WHY.map((item) => `<p class="pl-sub"><strong>${esc(item.t)}.</strong> ${esc(item.d)}</p>`).join("")}
        <p class="pl-sub">As more retailers join, broader catalog coverage makes shopping results more useful and brings more demand back to retailers.</p>`)}
    </div>
    <figure class="pl-workbench">
      <img class="pl-workbench-photo" src="/assets/journey/shelf-workbench.jpg" alt="An oak shelf board, two metal brackets and brass screws on a workbench" width="1050" height="700" loading="lazy" decoding="async">
      <figcaption class="pl-workbench-note">
        <span class="pl-workbench-request">“I want to put up a shelf.”</span>
        <span class="pl-shelf-sketch" aria-hidden="true">
          <i class="pl-shelf-line"></i>
          <i class="pl-shelf-bracket"></i>
          <i class="pl-shelf-bracket"></i>
          <i class="pl-shelf-guide"></i>
        </span>
        <span class="pl-workbench-parts">Board · 2 brackets · Screws</span>
      </figcaption>
    </figure>
  </div></section>`;

  const partnership = `<section class="pl-partnership" id="tiv-taam-announcement">
    <img src="/assets/agile-tiv-taam-partnership.png" width="1600" height="837" loading="lazy" decoding="async"
      alt="Agile and Tiv Taam partnership expansion. From intent to full basket. Expanding our partnership with Tiv Taam.">
  </section>`;

  // ---------- reveal ----------
  let io = null;
  function reveal(root) {
    if (!io) io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("pl-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    root.querySelectorAll(".pl-rv").forEach((el) => io.observe(el));
  }
  function insert(ref, html, id) {
    const existing = document.getElementById(id);
    if (!ref || existing) return existing;
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    const nodes = [...t.content.children];
    nodes.forEach((n) => n.setAttribute("data-pl", ""));
    ref.after(...nodes);
    nodes.forEach(reveal);
    return nodes[0];
  }

  function ensure() {
    const path = location.pathname;
    const main = document.querySelector("main");
    if (!main) return;
    if (path !== "/" && path !== "/index.html") return;
    [...main.querySelectorAll("section h2")].forEach((h) => {
      if (h.textContent.trim() === "Win one vertical deeply, then replicate") h.closest("section").style.display = "none";
    });
    const layer = insert(document.getElementById("ag-scale"), blockB(), "pl-layer");
    const why = insert(layer, blockC(), "pl-why");
    insert(why, partnership, "tiv-taam-announcement");
  }
  let t = 0;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(ensure, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
