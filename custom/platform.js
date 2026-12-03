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
      <h2 class="pl-h2 pl-home-heading"><span class="g">From dinner plans</span> <br>to a full grocery basket</h2>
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

  const COMPANIES = [
    { name: "Samsung", logo: "logo-samsung-BE2Wg9Ja.png", width: 800, height: 500 },
    { name: "TIV TAAM", logo: "logo-tiv-taam-color.png", width: 346, height: 123 },
    { name: "BUG", logo: "logo-bug-color.png", width: 170, height: 66 },
  ];
  const companyCarousel = `<section class="pl pl-companies" id="pl-companies" aria-labelledby="pl-company-title" aria-roledescription="carousel">
    <div class="pl-wrap">
      <h2 id="pl-company-title">Featured companies</h2>
      <ul class="pl-company-track" id="pl-company-logos" aria-label="Company logos" tabindex="0">
        ${COMPANIES.map(({ name, logo, width, height }, index) => `
          <li class="pl-company-logo" data-active="${index === 1}">
            <img src="/assets/${logo}" alt="${name}" width="${width}" height="${height}" loading="lazy" decoding="async" draggable="false">
          </li>`).join("")}
      </ul>
      <div class="pl-company-controls" role="group" aria-label="Select company">
        ${COMPANIES.map(({ name }, index) => `<button type="button" aria-label="Show ${name}" aria-controls="pl-company-logos" aria-current="${index === 1}"></button>`).join("")}
      </div>
    </div>
  </section>`;

  function mountCompanyCarousel(carousel) {
    const track = carousel.querySelector(".pl-company-track");
    const slides = [...track.children];
    const controls = [...carousel.querySelectorAll(".pl-company-controls button")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const count = slides.length;
    const stepAngle = 2 * Math.PI / count;
    let active = 1;
    let position = active;
    let radius;
    let verticalRadius;
    let dragDistance;
    let frame = 0;
    let wheelEnd;
    let drag;

    const wrap = (value) => ((value % count) + count) % count;

    function render() {
      const closest = wrap(Math.round(position));
      slides.forEach((slide, index) => {
        // Project a tilted ring using translation only so every logo faces the viewer.
        const angle = (index - position) * stepAngle;
        const depth = Math.cos(angle);
        slide.style.setProperty("--pl-orbit-x", `${(radius * Math.sin(angle)).toFixed(2)}px`);
        slide.style.setProperty("--pl-orbit-y", `${(verticalRadius * depth).toFixed(2)}px`);
        slide.style.setProperty("--pl-orbit-z", `${((depth - 1) * 96).toFixed(2)}px`);
        slide.style.setProperty("--pl-orbit-opacity", (1 - (1 - depth) * .11).toFixed(3));
        slide.style.zIndex = String(Math.round((depth + 1) * 100));
      });
      if (closest === active) return;
      active = closest;
      slides.forEach((slide, index) => { slide.dataset.active = String(index === active); });
      controls.forEach((control, index) => control.setAttribute("aria-current", String(index === active)));
    }

    function layout() {
      radius = Math.min(track.clientWidth * .34, 360);
      verticalRadius = track.clientHeight * .26;
      dragDistance = Math.max(88, Math.min(track.clientWidth * .34, 290));
      render();
    }

    function moveTo(target) {
      clearTimeout(wheelEnd);
      cancelAnimationFrame(frame);
      const from = position;
      if (motion.matches || Math.abs(target - from) < .001) {
        position = wrap(target);
        render();
        return;
      }
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / 360);
        position = from + (target - from) * (1 - (1 - progress) ** 3);
        if (progress < 1) frame = requestAnimationFrame(step);
        else position = wrap(target);
        render();
      }
      frame = requestAnimationFrame(step);
    }

    function select(index) {
      const offset = wrap(index - position + count / 2) - count / 2;
      moveTo(Math.round(position + offset));
    }

    controls.forEach((control, index) => control.addEventListener("click", () => select(index)));
    track.addEventListener("keydown", (event) => {
      const order = { ArrowLeft: wrap(active - 1), ArrowRight: wrap(active + 1), Home: 0, End: count - 1 };
      const next = order[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      select(next);
    });

    track.addEventListener("wheel", (event) => {
      if (drag || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      cancelAnimationFrame(frame);
      clearTimeout(wheelEnd);
      position += event.deltaX / dragDistance;
      render();
      wheelEnd = setTimeout(() => moveTo(Math.round(position)), 120);
    }, { passive: false });

    track.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      clearTimeout(wheelEnd);
      cancelAnimationFrame(frame);
      drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, position };
      track.setPointerCapture(event.pointerId);
    });
    track.addEventListener("pointermove", (event) => {
      if (event.pointerId !== drag?.pointer) return;
      const delta = event.clientX - drag.x;
      if (!drag.moving) {
        if (Math.abs(delta) < Math.max(5, Math.abs(event.clientY - drag.y))) return;
        drag.moving = true;
        track.classList.add("is-dragging");
      }
      position = drag.position - delta / dragDistance;
      render();
    });
    function endDrag(event) {
      if (event.pointerId !== drag?.pointer) return;
      drag = null;
      track.classList.remove("is-dragging");
      moveTo(Math.round(position));
    }
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("lostpointercapture", endDrag);
    layout();
    const resize = new ResizeObserver(() => {
      if (!track.isConnected) {
        clearTimeout(wheelEnd);
        cancelAnimationFrame(frame);
        resize.disconnect();
        return;
      }
      layout();
    });
    resize.observe(track);
  }

  // ---------- reveal ----------
  let io = null;
  function reveal(root) {
    if (!io) io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("pl-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    root.querySelectorAll(".pl-rv").forEach((el) => io.observe(el));
  }
  function insert(ref, html, id, mount) {
    const existing = document.getElementById(id);
    if (!ref || existing) return existing;
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    const nodes = [...t.content.children];
    nodes.forEach((n) => n.setAttribute("data-pl", ""));
    ref.after(...nodes);
    nodes.forEach(reveal);
    mount?.(nodes[0]);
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
    insert(why, companyCarousel, "pl-companies", mountCompanyCarousel);
  }
  let t = 0;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(ensure, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
