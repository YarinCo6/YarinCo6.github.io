/*
 * Home: DIY and grocery shopper journeys (replace "Smarter Retail at Scale").
 * Dec 2026, from deck slide 9 "From AI Search to In-Store Purchase". v2, "cinematic":
 *   - a dark, full-screen pinned scene; each of the 6 steps has its own real photo filling
 *     the screen (crossfade + a slow scroll-driven zoom),
 *   - one floating phone in 3D on top; its screen changes per step and it re-angles,
 *   - step 3: real product photos fly out of the phone; step 5: the phone becomes an AR
 *     window onto the aisle behind it ("Bay 22"); step 6: purchase confirmed burst.
 *   - no step numbers or rail: the phone shows the progress; each step is a title + one line.
 * Framed as "what your shopper experiences, powered by Agile" (Agile is the layer, not a
 * consumer app). After the pinned part: outcomes + CTA, then the "Learn more" dropdowns.
 * Photos: Unsplash for DIY and ImageGen for grocery. Prices, locations and times are example values.
 * (The earlier iPad-chat version is in git history.)
 */
import { mountHeroIntro } from "./hero-intro.js";
import { mountJourneyPicker, neutralScreen } from "./journey-picker.js";
import { getReloadPosition } from "./scroll-position.js";
import { talkLink } from "./talk-button.js";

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
    { t: "AI Search & Intent", d: "It starts with a problem, in the shopper’s own words.", e: "Project Intelligence", app: "AI assistant", bg: PH.drip, pos: "60% 55%", wideShot: true },
    { t: "Smart Guidance & Project Plan", d: "A step-by-step plan and exactly what it takes.", e: "Project Intelligence", app: "Project plan", bg: PH.bench, pos: "50% 50%" },
    { t: "Personalized Recommendations", d: "The right parts, from this retailer’s live catalog.", e: "Product & Basket Intelligence", app: "Recommended for you", bg: PH.wall, pos: "50% 40%" },
    { t: "Find the Nearest Store", d: "In stock, at the right price, 2.3 km away.", e: "Inventory & Pricing Intelligence", app: "Nearest store", bg: PH.aisle, pos: "50% 50%" },
    { t: "In-Store Navigation", d: "Straight to the right bay, in minutes.", e: "Store & Execution Intelligence", app: "In store", bg: PH.bay, pos: "30% 40%" },
    { t: "Smart Checkout & Purchase", d: "Paid in seconds. A sale the store can attribute.", e: "Execution Services", app: "Checkout", bg: PH.pay, pos: "50% 30%" },
  ];
  const PRODUCTS = [
    { n: "Chrome basin faucet", p: "$89", img: PH.faucet, detail: "★ 4.7" },
    { n: "Adjustable wrench", p: "$15", img: PH.wrench, detail: "★ 4.8" },
    { n: "Pliers & driver set", p: "$22", img: PH.tools, detail: "★ 4.6" },
  ];
  const DIY = {
    photo: U, steps: STEPS, products: PRODUCTS,
    ask: ASK, greeting: "What are you working on?",
    reply: "Easy fix. I’ll build your plan, the parts and where to get them today.",
    plan: { img: PH.bench, caption: "~45 min · Easy", instructions: ["Shut off the water", "Remove the old faucet", "Install and seal the new one", "Turn on and test"] },
    location: { store: "Branch 4", distance: "2.3 km", travel: "~7 min" },
    shelf: { img: PH.bay, area: "Bay 22", department: "Plumbing", item: PRODUCTS[0], name: "Basin faucet", position: "Shelf 3 · left side", distance: "18 m" },
    total: "$126", checkout: "42 sec",
  };
  const GROCERY_PRODUCTS = [
    { n: "Spaghetti", p: "$3.49", img: "spaghetti", detail: "500 g" },
    { n: "Ground beef", p: "$8.99", img: "ground-beef", detail: "500 g" },
    { n: "Tomato basil sauce", p: "$4.29", img: "tomato-sauce", detail: "400 g" },
  ];
  const GROCERY = {
    photo: (name) => `/assets/journey/grocery/${name}.jpg`,
    steps: [
      { t: "What’s for dinner?", d: "A shopper asks for spaghetti bolognese and everything they need to make it.", app: "AI sous-chef", bg: "dinner", pos: "50% 52%" },
      { t: "A recipe and a plan", d: "The assistant suggests a 30-minute recipe and a shopping list.", app: "Recipe plan", bg: "prep", pos: "50% 50%" },
      { t: "From recipe to full basket", d: "Agile matches every ingredient to a product in the retailer’s catalog.", singleLine: true, app: "Recipe basket", bg: "basket", pos: "44% 51%" },
      { t: "Find it in stock nearby", d: "All three ingredients are available at one store, 1.2 km away.", app: "Nearest store", bg: "market", pos: "53% 50%" },
      { t: "Straight to the right aisle", d: "Find the tomato sauce on the exact shelf.", singleLine: true, app: "In store", bg: "pasta-aisle", pos: "40% 50%" },
      { t: "Dinner is sorted", d: "The shopper checks out with everything for dinner.", app: "Checkout", bg: "checkout", pos: "49% 54%" },
    ],
    products: GROCERY_PRODUCTS,
    ask: "I want to make spaghetti bolognese tonight",
    greeting: "What are you cooking?",
    reply: "Let’s make it in 30 minutes. I’ll find the ingredients at a store near you.",
    plan: { img: "prep", caption: "~30 min · Serves 4", instructions: ["Cook the spaghetti", "Brown the ground beef", "Stir in the sauce and simmer", "Toss with the spaghetti"] },
    location: { store: "Market St.", distance: "1.2 km", travel: "~5 min" },
    shelf: { img: "pasta-aisle", area: "Aisle 6", department: "Pantry", item: GROCERY_PRODUCTS[2], name: "Tomato basil sauce", position: "Shelf 2 · left side", distance: "12 m" },
    total: "$16.77", checkout: "38 sec",
  };
  const OUTCOMES = [
    {
      t: "Intent-based commerce", d: "Shoppers ask for outcomes, in their own words", img: PH.drip, pos: "50% 45%",
      detail: "A shopper can describe what they want to make or fix. Agile turns a request like “I want to put up a shelf” into a project plan and a list of what they’ll need.",
    },
    {
      t: "Personalized recommendations", d: "The right products for the project or recipe", img: PH.wall, pos: "50% 40%",
      detail: "Agile matches ingredients or compatible parts to products in the retailer’s catalog. It uses branch stock and current prices to build a useful basket and surface offers that fit what the shopper is trying to do.",
    },
    {
      t: "From LLM chat to the store", d: "From a chat to the right shelf", img: PH.bay, pos: "25% 30%",
      detail: "Shoppers can start with a chat at home and pick up the journey in the retailer’s loyalty app. In store, the same basket shows what’s available at that branch and where to find it, down to the aisle and shelf.",
    },
    {
      t: "Bigger baskets & loyalty", d: "Whole projects and meals in a single basket", img: PH.bench, pos: "50% 50%",
      detail: "A pasta request can become the ingredients for a full meal. A shelf project can bring the board, brackets and fixings into one basket. Retailers can offer the same guidance in their loyalty app on future visits.",
    },
    {
      t: "New Retail Media Stream", d: "Brand offers that fit the basket", img: "retail-media-shelf", pos: "74% 48%",
      detail: "Once a shopper shares what they want to make or fix, brands can pay to feature a relevant product or offer. Retailers can show those offers in the basket, in their loyalty app or on in-store screens, creating a new source of revenue.",
    },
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

  function background(journey, filename, position = "") {
    const positioning = position ? ` style="background-position:${position}"` : "";
    return `data-jr-photo="${journey.photo(filename)}"${positioning}`;
  }

  // ---------- the six phone screens ----------
  function screens(journey) {
    const { greeting, ask, reply, plan, products, photo, total, location, shelf, checkout } = journey;
    const count = products.length;
    return [
    `<div class="jr-s s1">
      <div class="jr-hello">${ic("spark")}<b>${greeting}</b></div>
      <div class="jr-bub me">${ask}</div>
      <div class="jr-ai"><span class="jr-dots"><i></i><i></i><i></i></span></div>
      <div class="jr-bub ai">${reply}</div>
    </div>`,
    `<div class="jr-s s2">
      <div class="jr-hero-img" ${background(journey, plan.img)}><span>${ic("clock")}${plan.caption}</span></div>
      <ol class="jr-plan">${plan.instructions.map((instruction, i) => `<li><b>${i + 1}</b>${instruction}</li>`).join("")}</ol>
    </div>`,
    `<div class="jr-s s3">
      ${products.map((x) => `<div class="jr-prod"><img src="${photo(x.img)}" alt="${x.n}" loading="lazy"><div><b>${x.n}</b><em>${x.detail}</em></div><strong>${x.p}</strong></div>`).join("")}
      <div class="jr-basket">${ic("cart")}<b>${count} items · ${total}</b><span>Add all</span></div>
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
      <div class="jr-eta"><b>${location.distance}</b><span>${location.travel}</span></div>
      <div class="jr-stock">${ic("check")}${count} of ${count} in stock · ${location.store}</div>
    </div>`,
    `<div class="jr-s s5">
      <div class="jr-cam" ${background(journey, shelf.img)}></div>
      <div class="jr-ar">${ic("up")}<b>${shelf.area}</b><span>${shelf.department}</span></div>
      <div class="jr-find">
        <img src="${photo(shelf.item.img)}" alt="">
        <div><b>${shelf.name}</b><span>${shelf.position}</span></div>
        <em>${shelf.distance}</em>
      </div>
    </div>`,
    `<div class="jr-s s6">
      <div class="jr-burst"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="jr-ok">${ic("check")}</div>
      <b class="jr-ok-t">Purchase confirmed</b>
      <div class="jr-thumbs">${products.map((x) => `<img src="${photo(x.img)}" alt="">`).join("")}</div>
      <div class="jr-rcpt">
        <div><span>Total</span><b>${total}</b></div>
        <div><span>Store</span><b>${location.store}</b></div>
        <div><span>Checkout</span><b>${checkout}</b></div>
      </div>
    </div>`,
    ];
  }

  const accItem = (t, body) =>
    `<div class="ag-acc-item"><button class="ag-acc-btn" type="button" aria-expanded="false"><span>${t}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="ag-acc-panel"><div><p>${body}</p></div></div></div>`;

  const track = (journey) => `
    <div class="jr-stage jr-journey">
      <div class="jr-environment" aria-hidden="true">
        <div class="jr-bgs">${journey.steps.map((s, i) => `<div class="jr-bg b${i}${s.wideShot ? " jr-faucet-bg" : ""}${i === 0 ? " on" : ""}" ${background(journey, s.bg, s.pos)}></div>`).join("")}</div>
        <div class="jr-shade"></div>
      </div>
      <div class="ag-wrap jr-in">
        <div class="jr-copy">
          <div class="jr-steps">${journey.steps.map((s, i) => `<div class="jr-step${i === 0 ? " on" : ""}"><h2 class="jr-h">${s.t}</h2><p${s.singleLine ? ' class="jr-single-line"' : ""}>${s.d}</p></div>`).join("")}</div>
        </div>
        <div class="jr-phone-wrap" data-s="0">
          ${journey.products.map((x, i) => `<div class="jr-fly f${i}"><img src="${journey.photo(x.img)}" alt=""><span>${x.p}</span></div>`).join("")}
          <div class="jr-phone"><div class="jr-screen">
            ${neutralScreen}
            <div class="jr-bar"><span>9:41</span><i></i></div>
            <div class="jr-app">${journey.steps.map((s, i) => `<b class="${i === 0 ? "on" : ""}">${s.app}</b>`).join("")}</div>
            <div class="jr-view">${screens(journey).map((h, i) => `<div class="jr-pane${i === 0 ? " on" : ""}">${h}</div>`).join("")}</div>
            <div class="jr-by">powered by <b>Agile</b></div>
          </div></div>
        </div>
      </div>
    </div>`;

  const journeyHtml = () => `<section id="ag-diy" class="aj-journey-scene" aria-label="DIY shopping journey" hidden>
    ${track(DIY)}
  </section>
  <section id="ag-grocery" class="aj-journey-scene jr-grocery" aria-label="Grocery shopping journey">
    ${track(GROCERY)}
  </section>
  <div id="ag-journey-picker" inert></div>`;

  const resultHtml = () => `<div class="jr-end" id="the-result"><div class="ag-wrap">
      <div class="jr-end-head ag-rv">
        <span class="jr-kick">The result</span>
        <h2 class="jr-end-h">A smarter, easier, more personalized <br><span>shopping experience</span></h2>
      </div>
      <div class="jr-tiles ag-rv">${OUTCOMES.map((o, i) => `
        <button type="button" class="jr-tile" data-outcome="${i}" aria-haspopup="dialog" aria-controls="jr-outcome-dialog">
          <span class="jr-tile-img" aria-hidden="true" style="background-image:url('${U(o.img)}');background-position:${o.pos}"></span>
          <span class="jr-tile-open" aria-hidden="true">+</span>
          <span class="jr-tile-t"><b>${o.t}</b><span>${o.d}</span></span>
        </button>`).join("")}
      </div>
      <dialog class="jr-outcome-dialog" id="jr-outcome-dialog" aria-labelledby="jr-outcome-title" aria-describedby="jr-outcome-description">
        <div class="jr-outcome-content">
          <form method="dialog">
            <button type="submit" class="jr-outcome-close" aria-label="Close" autofocus>×</button>
          </form>
          <h2 id="jr-outcome-title"></h2>
          <p id="jr-outcome-description"></p>
        </div>
      </dialog>
      <div class="jr-cta-row ag-rv">${talkLink("Bring it to your stores")}</div>
      <div class="jr-learn ag-rv">
        <span class="jr-learn-h">Learn more</span>
        <div class="jr-learn-row">${DETAILS.map(([t, b], i) => `<div class="jr-lc"><button type="button" class="jr-lc-btn" aria-expanded="false"><span class="jr-lc-logo" aria-hidden="true"></span><b>${t}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="jr-lc-panel"><div><p>${b}</p></div></div></div>`).join("")}</div>
      </div>
  </div></div>`;

  function mountOutcomeDialog(result) {
    const dialog = result.querySelector(".jr-outcome-dialog");
    const title = dialog.querySelector("h2");
    const description = dialog.querySelector("p");
    let opener;

    result.querySelector(".jr-tiles").addEventListener("click", (event) => {
      const tile = event.target.closest("[data-outcome]");
      if (!tile) return;
      const outcome = OUTCOMES[tile.dataset.outcome];
      title.textContent = outcome.t;
      description.textContent = outcome.detail;
      opener = tile;
      dialog.showModal();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
  }

  // ---------- no orphan words inside the phone ----------
  const GLUE = ".jr-hello b, .jr-bub, .jr-plan li, .jr-prod b, .jr-basket b, .jr-eta span, .jr-stock, .jr-ar span, .jr-find b, .jr-find span, .jr-ok-t, .jr-hero-img span, .jr-end-h, .jr-tile-t span, .jr-lc-panel p, .jr-step p";
  function noOrphans(root) {
    root.querySelectorAll(GLUE).forEach((el) => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      for (let i = nodes.length - 1; i >= 0; i--) {
        const t = nodes[i].nodeValue.replace(/\s+$/, ""), k = t.lastIndexOf(" ");
        if (k > 0) { nodes[i].nodeValue = t.slice(0, k) + " " + t.slice(k + 1); break; }
        if (t.trim()) break;
      }
    });
  }

  // ---------- mount / scroll ----------
  let host = null, sec = null, io = null, scene = null, selectJourney = null;
  let switchTimer = 0;
  let scrollFrame = 0;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function followJourneyLink() {
    if (!scene?.hero.isConnected) return;
    const { hash } = location;
    if (hash === "#the-result") {
      requestAnimationFrame(() => {
        if (location.hash === hash) host?.querySelector(hash)?.scrollIntoView({ behavior: "instant" });
      });
      return;
    }
    const direct = hash === "#ag-grocery" || hash === "#ag-diy";
    if (direct) {
      selectJourney(hash.slice(4));
    } else if (hash !== "#ag-journey-picker" && hash !== "#ag-scale") {
      return;
    }
    const current = scene;
    requestAnimationFrame(() => {
      if (scene !== current || location.hash !== hash) return;
      scrollTo({ top: current.top + current.openingLength + (direct ? current.pickerLength : 0) + 4, behavior: "instant" });
      tick();
    });
  }

  function measureScene() {
    if (!scene) return;
    const { hero, stage } = scene;
    const style = getComputedStyle(hero);
    const height = stage.offsetHeight;
    scene.top = hero.getBoundingClientRect().top + scrollY;
    scene.openingLength = height * parseFloat(style.getPropertyValue("--ah-opening-length"));
    scene.pickerLength = height * parseFloat(style.getPropertyValue("--ah-picker-length"));
    scene.journeyLength = height * parseFloat(style.getPropertyValue("--ah-journey-length"));
    scene.length = height + scene.openingLength + scene.pickerLength + scene.journeyLength;
    scene.stacked = matchMedia("(max-width: 900px)").matches;
  }

  function loadPhoto(element) {
    if (!element.style.backgroundImage) element.style.backgroundImage = `url("${element.dataset.jrPhoto}")`;
  }

  function loadStepPhotos(journey, step) {
    journey.stepPhotos[step]?.forEach(loadPhoto);
  }

  function fitJourneyText(experience) {
    const canvas = document.createElement("canvas").getContext("2d");
    if (!canvas) return;
    const lines = [...experience.querySelectorAll(".aj-panel h2, .jr-h, .jr-single-line")];
    const measure = () => {
      if (!experience.isConnected) return;
      const fits = lines.map((line) => {
        const style = getComputedStyle(line);
        const text = line.textContent.trim();
        const tracking = 100 * (parseFloat(style.letterSpacing) || 0) / parseFloat(style.fontSize);
        canvas.font = `${style.fontWeight} 100px ${style.fontFamily}`;
        const measured = canvas.measureText(text).width + tracking * Array.from(text).length;
        return `${(9950 / measured).toFixed(3)}cqi`;
      });
      lines.forEach((line, index) => line.style.setProperty("--aj-line-fit", fits[index]));
    };
    measure();
    const heading = getComputedStyle(lines[0]);
    document.fonts.load(`${heading.fontWeight} 100px ${heading.fontFamily}`).then(measure, () => {});
  }

  function mount(hero) {
    const reloadPosition = getReloadPosition();
    const stage = hero.querySelector(".ah-stage");
    mountHeroIntro(stage);
    const experience = document.createElement("div");
    // no slide while the scene is first set up (e.g. a reload in the middle of it)
    experience.className = "aj-experience aj-mounting";
    requestAnimationFrame(() => requestAnimationFrame(() => experience.classList.remove("aj-mounting")));
    experience.inert = true;
    experience.innerHTML = journeyHtml();
    stage.append(experience);
    hero.classList.add("ah-ready");
    host.innerHTML = resultHtml();
    mountOutcomeDialog(host);
    noOrphans(experience);
    noOrphans(host);
    requestAnimationFrame(sizeLearn);
    const journeys = [...experience.querySelectorAll(".jr-journey")].map((track) => {
      const q = (selector) => [...track.querySelectorAll(selector)];
      const bgs = q(".jr-bg");
      const panes = q(".jr-pane");
      const firstPhoto = new Image();
      firstPhoto.src = bgs[0].dataset.jrPhoto;
      firstPhoto.decode().catch(() => {});
      loadPhoto(bgs[0]);
      return {
        track, section: track.closest("section"), steps: q(".jr-step"), panes, apps: q(".jr-app b"), bgs,
        stepPhotos: panes.map((pane, i) => [bgs[i], ...pane.querySelectorAll("[data-jr-photo]")]),
        wrap: track.querySelector(".jr-phone-wrap"), copy: track.querySelector(".jr-copy"),
        environment: track.querySelector(".jr-environment"), last: -1, nextStepReady: false,
      };
    });
    journeys.forEach((journey) => { journey.name = journey.section.id.slice(3); });
    const picker = experience.querySelector("#ag-journey-picker");
    const initial = reloadPosition?.journey ?? { "#ag-diy": "diy", "#ag-grocery": "grocery" }[location.hash] ?? null;
    scene = { hero, stage, experience, picker, journeys, copy: stage.querySelector(".ah-copy"), active: null, neutral: true };
    measureScene();
    const showChoice = mountJourneyPicker(picker, {
      onChoose(name) {
        choose(name, true);
        // jump to the first step: the stage is pinned, so only the scroll position changes
        const start = scene.top + scene.openingLength + scene.pickerLength + 2;
        if (scrollY < start) scrollTo({ top: start, behavior: "instant" });
        tick(true);
      },
    });
    scene.showChoice = showChoice;
    showJourney(journeys.find(({ name }) => name === (initial ?? "grocery")));
    if (initial) choose(initial, false); else setNeutral(false);
    selectJourney = (name) => { choose(name, false); tick(true); };
    fitJourneyText(experience);
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ag-in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    host.querySelectorAll(".ag-rv").forEach((el) => io.observe(el));
    host.querySelector(".jr-cta-row a").addEventListener("click", (e) => {
      // SPA navigation through the site's own router (React Router listens to popstate)
      e.preventDefault(); history.pushState({}, "", "/contact"); dispatchEvent(new PopStateEvent("popstate")); scrollTo(0, 0);
    });
    tick();
    if (!reloadPosition) followJourneyLink();
  }

  // ---------- picking a journey ----------
  function showJourney(next) {
    scene.active = next;
    scene.journeys.forEach(({ section }) => { section.hidden = section !== next.section; });
  }

  // fades and the phone's slide run on CSS transitions while .aj-switching is on
  function startSwitch() {
    scene.experience.classList.add("aj-switching");
    clearTimeout(switchTimer);
    switchTimer = setTimeout(() => {
      switchTimer = 0;
      scene?.experience.classList.remove("aj-switching");
      tick(true);
    }, 1000);
  }

  function choose(name, animate) {
    const next = scene.journeys.find((journey) => journey.name === name);
    if (!next || (!scene.neutral && next === scene.active)) return;
    if (animate) startSwitch();
    if (next !== scene.active) {
      // swap the scene while it still looks neutral (phone centered, no photo, no story)
      for (const element of [next.environment, next.copy]) element.style.opacity = "0";
      if (!scene.neutral) setNeutral(false);
      showJourney(next);
      next.wrap.getBoundingClientRect();
    }
    scene.neutral = false;
    scene.experience.classList.remove("aj-neutral");
    scene.experience.dataset.journey = name;
    scene.showChoice(name);
  }

  function setNeutral(animate) {
    if (animate) startSwitch();
    scene.neutral = true;
    scene.experience.classList.add("aj-neutral");
    delete scene.experience.dataset.journey;
    scene.showChoice(null);
  }

  function tickJourney(journey, progress, inView, reduced) {
    const frame = seg(progress, 0.02, 0.97) * journey.steps.length;
    const step = Math.min(journey.steps.length - 1, Math.floor(frame));
    journey.track.classList.toggle("jr-in-view", inView);
    if (!reduced && inView) {
      const bg = journey.bgs[step];
      const stepProgress = clamp(frame - step);
      const scale = bg.classList.contains("jr-faucet-bg") ? 1 + .04 * stepProgress : 1.14 - .1 * stepProgress;
      const transform = `scale(${scale.toFixed(4)})`;
      if (bg.style.transform !== transform) bg.style.transform = transform;
    }
    if (step === journey.last) return;
    journey.last = step;
    loadStepPhotos(journey, step);
    if (step > 0) loadStepPhotos(journey, step + 1);
    journey.steps.forEach((element, i) => element.classList.toggle("on", i === step));
    journey.apps.forEach((element, i) => element.classList.toggle("on", i === step));
    journey.bgs.forEach((element, i) => element.classList.toggle("on", i === step));
    journey.panes.forEach((element, i) => {
      element.classList.toggle("on", i === step);
      element.classList.toggle("past", i < step);
    });
    journey.wrap.dataset.s = String(step);
  }

  function ease(value, start, end) {
    const t = seg(value, start, end);
    return t * t * (3 - 2 * t);
  }

  function setOpacity(element, value) {
    const opacity = String(Math.round(value * 1000) / 1000);
    if (element.style.opacity !== opacity) element.style.opacity = opacity;
  }

  function setTranslation(element, x, y) {
    x = Math.round(x * 10) / 10;
    y = Math.round(y * 10) / 10;
    const translation = y ? `${x}px ${y}px` : x ? `${x}px` : "none";
    if (element.style.translate !== translation) element.style.translate = translation;
  }

  function tick(force = false) {
    if (!scene?.hero.isConnected || !scene.active) return;
    const { stage, experience, picker, copy, openingLength, pickerLength, journeyLength, stacked, length } = scene;
    const distance = clamp(scrollY - scene.top, 0, length);
    if (!force && distance === scene.lastDistance) return;
    const firstTick = scene.lastDistance === undefined;
    scene.lastDistance = distance;
    const opening = clamp(distance / openingLength);
    const choosing = clamp((distance - openingLength) / pickerLength);
    // back above the picker: the phone returns to the middle; past it without a pick: the shown journey starts
    if (!scene.neutral && distance < openingLength + pickerLength * .6) setNeutral(!firstTick && opening === 1);
    else if (scene.neutral && choosing === 1) choose(scene.active.name, true);
    const { neutral } = scene;
    const active = scene.active;
    const progress = clamp((distance - openingLength - pickerLength) / journeyLength);
    const reduced = motion.matches;
    const openingOut = reduced ? Number(opening === 1) : ease(opening, .05, stacked ? .49 : .54);
    const environmentIn = neutral ? 0 : reduced ? openingOut : ease(opening, .36, .98);
    const phoneIn = reduced ? openingOut : ease(opening, stacked ? .12 : .08, stacked ? .83 : .78);
    const pickerOut = neutral ? 0 : 1;
    const pickerIn = (reduced ? openingOut : ease(opening, stacked ? .43 : .48, .96)) * (1 - pickerOut);
    const storyIn = neutral ? 0 : 1;

    setOpacity(copy, 1 - openingOut);
    setOpacity(active.environment, environmentIn);
    setOpacity(active.wrap, phoneIn);
    setOpacity(picker, pickerIn);
    setOpacity(active.copy, storyIn);
    if (!reduced) {
      const rise = (1 - ease(opening, .04, .87)) * (stacked ? 124 : 88);
      const grocery = active.section.id === "ag-grocery";
      setTranslation(copy, 0, (stacked ? -58 : -46) * openingOut);
      setTranslation(active.wrap, stacked ? (grocery ? -8 : 8) * (1 - storyIn) : 0, rise - (stacked ? 9 : 16) * (1 - storyIn));
      setTranslation(picker, 0, (1 - ease(opening, .3, .96)) * 18 - pickerOut * 12);
      setTranslation(active.copy, 0, (1 - storyIn) * 18);
    } else {
      for (const element of [copy, active.wrap, picker, active.copy]) setTranslation(element, 0, 0);
    }

    const phase = choosing === 1 ? "journey" : pickerIn > .25 ? "picker" : "opening";
    if (stage.dataset.phase !== phase) stage.dataset.phase = phase;
    stage.classList.toggle("ah-opening-visible", environmentIn < 1 || experience.classList.contains("aj-switching"));
    const pickerInert = pickerIn < .55;
    if (picker.inert !== pickerInert) picker.inert = pickerInert;
    const experienceInert = phoneIn < .5;
    if (experience.inert !== experienceInert) experience.inert = experienceInert;
    const copyHidden = String(storyIn < .55);
    if (active.copy.getAttribute("aria-hidden") !== copyHidden) active.copy.setAttribute("aria-hidden", copyHidden);

    if (opening === 1 && !active.nextStepReady) {
      active.nextStepReady = true;
      loadStepPhotos(active, 1);
    }
    tickJourney(active, progress, phoneIn > .55 && distance < length, reduced);
  }

  function requestScrollUpdate() {
    if (!scene || scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      tick();
    });
  }

  function resizeScene() {
    measureScene();
    tick(true);
  }
  addEventListener("scroll", requestScrollUpdate, { passive: true });
  addEventListener("resize", resizeScene);
  motion.addEventListener("change", resizeScene);
  addEventListener("hashchange", followJourneyLink);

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
    if (!onHome) {
      if (host) {
        host.remove();
        host = null;
        sec = null;
        scene?.experience.remove();
        scene = null;
        selectJourney = null;
        clearTimeout(switchTimer);
        switchTimer = 0;
        io?.disconnect();
      }
      return;
    }
    const s = findSec();
    const hero = document.querySelector(".ah-hero");
    if (!s || !hero) return;
    if (s !== sec || !host || !host.isConnected) {
      if (host) host.remove();
      scene?.experience.remove();
      sec = s;
      sec.style.display = "none";
      host = document.createElement("div");
      host.id = "ag-scale";
      host.addEventListener("click", onHostClick);
      sec.after(host);
      mount(hero);
    }
  }

  let pend = false;
  new MutationObserver(() => { if (!pend) { pend = true; setTimeout(() => { pend = false; ensure(); }, 30); } }).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
