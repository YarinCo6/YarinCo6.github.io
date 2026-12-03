import { mountRetailPage } from "./retail-page.js";
import { talkLink } from "./talk-button.js";

const CHAPTERS = [
  {
    label: "Request",
    title: "Understand the project.",
    description: "A shopper can type, speak or share a photo. Agile works out what they’re trying to do so the conversation can start with the whole project.",
    screen: `<p class="hw-bubble hw-bubble-shopper">I want to paint my child’s room.</p>
      <p class="hw-bubble">Let’s put together what you’ll need for the walls.</p>`,
  },
  {
    label: "Basket",
    title: "Build the basket from your catalog.",
    description: "Agile matches the paint and accessories to your assortment, checks prices and confirms what’s in stock at a nearby branch. A relevant brand offer can appear alongside those items.",
    screen: `<h3>Room painting kit</h3>
      <p class="hw-stock">Available at the example branch</p>
      <ul class="sp-device-list">
        <li><strong>Washable wall paint</strong><span>Paint</span></li>
        <li><strong>Roller and tray</strong><span>Tools</span></li>
        <li><strong>Painter’s tape</strong><span>Supplies</span></li>
      </ul>`,
  },
  {
    label: "Shelf",
    title: "Show shoppers where to find it.",
    description: "When the shopper gets to the store, the same basket can show the aisle and shelf for each item. The guidance can live on their phone or in the retailer’s existing shopping channels.",
    screen: `<h3>Find your paint in store</h3>
      <div class="hw-mini-map">
        <span class="hw-map-route"></span>
        <span class="hw-map-tag">Aisle 6</span>
      </div>
      <p class="hw-stock">Washable wall paint · Shelf 2</p>`,
  },
];

const ROLLOUT = [
  ["Weeks 1–2", "Connect your retail data", "Connect your catalog, prices and branch inventory. Add store maps and product locations for in-store guidance."],
  ["Weeks 3–4", "Configure the experience", "Set up the shopping journeys, recommendations and relevant brand offers for your assortment."],
  ["Weeks 5–6", "Test in store and launch", "Validate availability and shelf locations, test with store teams, train staff and monitor the launch."],
];

const content = `
  <section class="sp-hero hw-hero" aria-labelledby="hw-title">
    <img class="hw-hero-photo" src="/assets/how-it-works-paint-aisle.jpg" width="1580" height="790" alt="" fetchpriority="high">
    <div class="sp-wrap">
      <div class="hw-hero-copy">
        <p class="sp-kicker">How It Works</p>
        <h1 id="hw-title">From a request <em>to the right shelf.</em></h1>
        <p class="sp-intro">See how Agile turns a request into a complete basket using your catalog, prices and local stock.</p>
      </div>
    </div>
  </section>

  <section class="hw-journey" id="how-journey" aria-label="How Agile builds a basket">
    <div class="sp-wrap hw-flow">
      <div class="hw-preview" aria-hidden="true">
        <div class="hw-stage" data-step="0">
          <ol class="hw-progress" role="list">
            ${CHAPTERS.map(({ label }, index) => `<li class="${index === 0 ? "is-active" : ""}">${label}</li>`).join("")}
          </ol>
          <div class="sp-device hw-handset">
            <div class="sp-screen">
              <div class="sp-device-header"><strong>Project advisor</strong><span>Agile</span></div>
              <div class="hw-screens">
                ${CHAPTERS.map(({ screen }, index) => `<div class="hw-screen-panel ${index === 0 ? "is-active" : ""}">${screen}</div>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hw-story">
        ${CHAPTERS.map(({ label, title, description }) => `
          <article class="sp-copy hw-chapter">
            <p class="sp-kicker">${label}</p>
            <h2>${title}</h2>
            <p>${description}</p>
          </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="sp-chapter hw-rollout" id="the-week" aria-labelledby="hw-rollout-title">
    <div class="sp-wrap">
      <div class="sp-copy hw-rollout-intro">
        <p class="sp-kicker">Rollout</p>
        <h2 id="hw-rollout-title">Built around the systems you have.</h2>
        <p>Start with your catalog, inventory, pricing and store locations. Connect your loyalty app through your existing interfaces if it’s part of the rollout.</p>
      </div>
      <ol class="hw-timeline" role="list">
        ${ROLLOUT.map(([weeks, title, description]) => `
          <li>
            <p class="sp-kicker">${weeks}</p>
            <h3>${title}</h3>
            <p>${description}</p>
          </li>`).join("")}
      </ol>
      <p class="hw-hardware">No new hardware required.</p>
    </div>
  </section>

  <div class="sp-closing">
    <div class="sp-wrap">
      <p>Plan a rollout for your stores.</p>
      ${talkLink()}
    </div>
  </div>`;

function mountJourney(host) {
  const stage = host.querySelector(".hw-stage");
  const story = host.querySelector(".hw-story");
  const chapters = [...story.children];
  const panels = [...stage.querySelectorAll(".hw-screen-panel")];
  const progress = [...stage.querySelectorAll(".hw-progress li")];
  const events = new AbortController();
  let current = 0;
  let frame = 0;

  function render() {
    frame = 0;
    if (!host.isConnected) {
      events.abort();
      resize.disconnect();
      return;
    }
    const threshold = innerHeight * .6;
    const next = Math.max(0, chapters.findLastIndex((chapter) => chapter.getBoundingClientRect().top <= threshold));
    if (next === current) return;
    current = next;
    stage.dataset.step = String(current);
    panels.forEach((panel, index) => panel.classList.toggle("is-active", index === current));
    progress.forEach((item, index) => item.classList.toggle("is-active", index === current));
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  const resize = new ResizeObserver(request);
  resize.observe(story);
  addEventListener("scroll", request, { passive: true, signal: events.signal });
  addEventListener("resize", request, { signal: events.signal });
  request();
}

mountRetailPage({
  id: "ag-how",
  title: "How It Works | Agile",
  content,
  onMount: mountJourney,
});
