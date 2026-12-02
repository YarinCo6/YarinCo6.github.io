import { mountRetailPage } from "./retail-page.js";
import { talkLink } from "./talk-button.js";

const ICON = {
  catalog: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  prices: '<path d="M12.6 3.5H20v7.4l-9 9-7.4-7.4z"/><circle cx="16" cy="8" r="1.4"/>',
  stock: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  map: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  app: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  cart: '<path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

const SOURCES = [
  ["catalog", "Catalog", "SKUs and categories"],
  ["prices", "Prices", "Price lists and promotions"],
  ["stock", "Stock", "Branch inventory"],
  ["map", "Store map", "Aisles and shelves"],
  ["app", "Loyalty app", "Your existing app"],
];
// Tile centres in the visual's 100 × 100 coordinate space, wired to the Agile core at (52, 50).
const WIRE_Y = [19, 34.5, 50, 65.5, 81];
const wire = (y) => `M33 ${y} C 41 ${y}, 39 50, 46 50`;

const LISTS = {
  grocery: ["Spaghetti bolognese", "Serves 4 · 30 min", [["Spaghetti", "500 g"], ["Ground beef", "500 g"], ["Tomato sauce", "400 g", true]]],
  diy: ["Put up a shelf", "1 wall shelf · 45 min", [["Pine board", "80 cm"], ["Shelf brackets", "2 pcs", true], ["Screws and anchors", "Pack of 8"]]],
};
const list = (mode) => {
  const [title, meta, items] = LISTS[mode];
  return `<div class="hw-list hw-list-${mode}">
    <p class="hw-list-title">${title}</p>
    <p class="hw-list-meta">${meta}</p>
    <ul>${items.map(([name, size, sponsored], i) => `<li style="--i:${i}"><span><b>${name}</b><small>${size}</small></span>${sponsored ? '<em class="hw-sponsored">Sponsored</em>' : ""}</li>`).join("")}</ul>
  </div>`;
};

const STEPS = [
  ["Weeks 1–2", "Connect your retail data", "Map the catalog, prices and branch inventory. Add store maps and product locations for in-store guidance."],
  ["Weeks 3–4", "Configure the shopping journey", "Set up Grocery or DIY, product recommendations and relevant brand offers around your assortment."],
  ["Weeks 5–6", "Test in store and launch", "Validate availability and shelf locations, test with store teams, train staff and monitor the rollout."],
];

const VISUAL = `
  <div class="hw-visual" aria-hidden="true">
    <p class="hw-week"><i></i><span>Week 1</span></p>

    <svg class="hw-wires" viewBox="0 0 100 100" preserveAspectRatio="none">
      ${WIRE_Y.map((y, i) => `<path class="hw-wire" style="--i:${i}" pathLength="1" d="${wire(y)}"/><path class="hw-flow" style="--i:${i}" pathLength="1" d="${wire(y)}"/>`).join("")}
      <path class="hw-wire-out" pathLength="1" d="M60 50 H 64"/>
    </svg>

    <ul class="hw-sources">
      ${SOURCES.map(([key, name, note], i) => `<li style="--i:${i};--y:${WIRE_Y[i]}%">${icon(key)}<span><b>${name}</b><small>${note}</small></span><i class="hw-plug"></i></li>`).join("")}
    </ul>

    <div class="hw-core"><img src="/assets/agile-logo-C9QKk4Pb.svg" alt="" width="86" height="28"><i></i><i></i></div>

    <div class="hw-map">
      <p class="hw-map-label">Market St. · Store map</p>
      <svg viewBox="0 0 200 170">
        <rect class="hw-aisle" x="18" y="30" width="22" height="100" rx="3"/>
        <rect class="hw-aisle" x="56" y="30" width="22" height="100" rx="3"/>
        <rect class="hw-aisle hw-aisle-hit" x="94" y="30" width="22" height="100" rx="3"/>
        <rect class="hw-aisle" x="132" y="30" width="22" height="100" rx="3"/>
        <rect class="hw-aisle" x="170" y="30" width="14" height="100" rx="3"/>
        <path class="hw-route" pathLength="1" d="M12 154 H 86 V 80 H 92"/>
        <circle class="hw-entry" cx="12" cy="154" r="4.5"/>
        <g class="hw-pin"><rect x="68" y="2" width="74" height="19" rx="5"/><path d="M100 20.5 L105 26 L110 20.5Z"/><text x="105" y="15">Aisle 8 · Bay 2</text></g>
      </svg>
    </div>

    <div class="hw-phone">
      <div class="hw-screen">
        <p class="hw-status">9:41</p>
        <div class="hw-toggle"><span>Grocery</span><span>DIY</span><i></i></div>
        <div class="hw-lists">${list("grocery")}${list("diy")}</div>
        <p class="hw-instock"><i></i>3 of 3 in stock · Aisle 8</p>
        <p class="hw-powered">powered by Agile</p>
      </div>
    </div>


    <ul class="hw-touch">
      ${[["app", "Shopper’s phone"], ["screen", "In-store screens"], ["cart", "Smart carts"]].map(([key, label], i) => `<li style="--i:${i}">${icon(key)}<span>${label}</span></li>`).join("")}
    </ul>
  </div>`;

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const ease = (p, from, to) => {
  const t = clamp01((p - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// Scroll timeline, 0 → 1 across the pinned section:
// 0.00–0.30 step 1 · sources plug into Agile
// 0.30–0.62 step 2 · the phone builds a Grocery basket, a brand slots in, then DIY
// 0.62–0.86 step 3 · store map, route to the shelf, "Live in store"
// 0.86–1.00 no new hardware · existing touchpoints light up
const PHASES = {
  tiles: [0.0, 0.16],
  wires: [0.06, 0.26],
  core: [0.02, 0.14],
  phone: [0.28, 0.38],
  items: [0.34, 0.44],
  sponsor: [0.43, 0.47],
  flip: [0.5, 0.56],
  dim: [0.6, 0.68],
  map: [0.62, 0.7],
  route: [0.68, 0.78],
  stock: [0.74, 0.78],
  live: [0.8, 0.84],
  touch: [0.87, 0.96],
};

function mountRollout(host) {
  const track = host.querySelector(".hw-track");
  if (!track) return;
  const stage = track.querySelector(".hw-stage");
  const steps = [...track.querySelectorAll(".hw-steps li")];
  const hardware = track.querySelector(".hw-hardware");
  const week = track.querySelector(".hw-week span");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let lastWeek = "";
  let lastStep = -1;

  function render() {
    frame = 0;
    if (!track.isConnected) return removeEventListener("scroll", request);
    const reduced = motion.matches;
    track.classList.toggle("is-static", reduced);
    let p = 1;
    if (!reduced) {
      const box = track.getBoundingClientRect();
      const length = track.offsetHeight - innerHeight;
      p = length > 0 ? clamp01(-box.top / length) : 1;
    }
    for (const [name, [from, to]] of Object.entries(PHASES)) stage.style.setProperty(`--${name}`, ease(p, from, to).toFixed(4));
    stage.style.setProperty("--rail", clamp01(p / 0.84).toFixed(4));

    const step = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
    if (step !== lastStep) {
      steps.forEach((li, i) => {
        li.classList.toggle("is-active", i === step);
        li.classList.toggle("is-done", i < step);
      });
      lastStep = step;
    }
    hardware.classList.toggle("is-active", p >= 0.87);

    // Two weeks per step, matching the "Weeks 1–2 / 3–4 / 5–6" labels.
    const [from, to] = [[0, 0.3], [0.3, 0.62], [0.62, 0.8]][step];
    const label = p >= 0.8 ? "Live in store" : `Week ${step * 2 + 1 + Math.min(1, Math.floor(((p - from) / (to - from)) * 2))}`;
    if (label !== lastWeek) {
      week.textContent = label;
      week.parentElement.classList.toggle("is-live", label === "Live in store");
      lastWeek = label;
    }
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  motion.addEventListener?.("change", request);
  render();
}

mountRetailPage({
  id: "ag-how",
  title: "How It Works | Agile",
  onMount: mountRollout,
  content: `
    <section class="sp-hero hw-hero" aria-labelledby="hw-title">
      <div class="sp-wrap">
        <p class="sp-kicker">How it works</p>
        <h1 id="hw-title">From your store systems <em>to the shopper’s phone.</em></h1>
        <p class="sp-intro">Agile uses your catalog, prices and branch stock to turn a request in text, voice or a photo into a full basket. It works with the mobile channels you already have.</p>
      </div>
    </section>

    <section class="hw-rollout" id="the-week" aria-labelledby="hw-rollout-title">
      <div class="hw-track">
        <div class="hw-stage">
          <div class="sp-wrap hw-layout">
            <div class="hw-copy">
              <p class="sp-kicker">Rollout</p>
              <h2 id="hw-rollout-title">Roll out with the systems you have.</h2>
              <p class="hw-lede">Start with a structured catalog, prices, stock and store locations. If a loyalty app is part of the journey, connect it through your existing interfaces.</p>
              <ol class="hw-steps" role="list">
                ${STEPS.map(([when, title, text]) => `<li><p class="hw-when">${when}</p><h3>${title}</h3><p>${text}</p></li>`).join("")}
              </ol>
              <p class="hw-hardware">No new hardware required.</p>
            </div>
            ${VISUAL}
          </div>
        </div>
      </div>
    </section>

    <div class="sp-closing">
      <div class="sp-wrap">
        <p>Plan a rollout for your stores.</p>
        ${talkLink()}
      </div>
    </div>`,
});
