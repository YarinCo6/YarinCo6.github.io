import { mountRetailPage } from "./retail-page.js";
import { talkLink } from "./talk-button.js";

// Follows the investor deck slide "One platform. One experience. Every touchpoint."
// (Agile Investor Deck, Nov 2026): the same four touchpoints, the deck's own photos and its four steps.
const deckPhoto = (name, alt) => `<figure class="sol-visual sol-visual-image sol-visual-deck">
  <img src="/assets/deck-touchpoint-${name}.jpg" width="552" height="277" alt="${alt}" decoding="async">
</figure>`;

const TOUCHPOINTS = [
  {
    id: "mobile",
    label: "Shopper’s phone and loyalty app",
    title: "On the shopper’s phone and in the loyalty app.",
    description: "Shoppers say what they want to make or do, on their own phone or in the loyalty app they already use. Agile turns it into a full basket from the retailer’s catalog, with current prices and branch stock.",
    visual: deckPhoto("mobile", "A shopper holding a phone with a recipe and its ingredients, in a grocery store"),
  },
  {
    id: "screens",
    label: "Interactive screens",
    title: "Interactive screens on the store floor.",
    description: "On an interactive store screen, shoppers describe what they need, compare products and see where to find them. Recommendations use the retailer’s catalog and branch availability.",
    visual: deckPhoto("screens", "A shopper using a large interactive screen that shows headphones"),
  },
  {
    id: "shelf",
    label: "Shelf touchpoints",
    title: "Help at the shelf, where the choice is made.",
    description: "A touchpoint on the shelf answers questions in the aisle, suggests what goes with the product in front of the shopper and shows where to find the rest.",
    visual: deckPhoto("shelf", "A small screen mounted on a grocery shelf, next to the products"),
  },
  {
    id: "carts",
    label: "Smart carts",
    title: "The full basket on the smart cart.",
    description: "On the cart’s screen, shoppers see their full basket, relevant brand offers and where each item is in the store, as they shop.",
    visual: deckPhoto("carts", "A shopper tapping a tablet mounted on a shopping cart"),
  },
];

const STEPS = ["Real-time intent", "Full basket", "Brand offer", "Shelf location"];

const content = `
  <section class="sp-hero sol-hero" aria-labelledby="sp-title">
    <div class="sp-wrap">
      <p class="sp-kicker">The solution</p>
      <h1 id="sp-title">One platform. One experience. <em>Every touchpoint.</em></h1>
      <p class="sp-intro">A platform that plugs into the retailer’s systems: catalog, prices, inventory and loyalty app. No new hardware.</p>
      <ol class="sol-steps">${STEPS.map((step, i) => `<li><b>${i + 1}</b>${step}</li>`).join("")}</ol>
    </div>
  </section>

  <section id="touchpoints" class="sp-chapter sol-touchpoints" aria-label="Shopping touchpoints">
    <div class="sp-wrap">
      <div class="sol-tabs" role="tablist" aria-label="Explore a touchpoint">
        ${TOUCHPOINTS.map(({ id, label }, index) => `
          <button type="button" role="tab" id="sol-tab-${id}" data-touchpoint="${id}" aria-controls="sol-panel-${id}"
            aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join("")}
      </div>
      ${TOUCHPOINTS.map(({ id, title, description, visual }, index) => `
        <div class="sol-touch-panel" role="tabpanel" id="sol-panel-${id}" aria-labelledby="sol-tab-${id}" tabindex="0"${index === 0 ? "" : " hidden"}>
          <div class="sp-copy">
            <h2>${title}</h2>
            <p>${description}</p>
          </div>
          ${visual}
        </div>`).join("")}
    </div>
  </section>

  <section id="agile-brain" class="sp-chapter sol-brain" aria-labelledby="sol-brain-title">
    <div class="sp-wrap">
      <div class="sp-copy sol-brain-copy">
        <p class="sp-kicker">Agile Brain</p>
        <h2 id="sol-brain-title">The intelligence behind every touchpoint.</h2>
        <p>Agile understands what the shopper is trying to do and matches it against your assortment, prices, inventory and store locations. The same logic serves the phone, the loyalty app, the store screens and the carts.</p>
      </div>
      <ol class="sol-flow" role="list">
        <li><strong>Shopper intent</strong><span>A request in the shopper’s own words</span></li>
        <li class="sol-flow-core"><strong>Match to your store</strong><span>Catalog, pricing and local stock</span></li>
        <li><strong>A full basket</strong><span>Products, relevant offers and shelf locations</span></li>
      </ol>
    </div>
  </section>

  <section id="retail-media" class="sp-chapter sol-media" aria-labelledby="sol-media-title">
    <div class="sp-wrap sp-chapter-grid">
      <div class="sp-copy">
        <p class="sp-kicker">Retail Media</p>
        <h2 id="sol-media-title">Reach shoppers <br><span>while they’re choosing.</span></h2>
        <p>Brands and suppliers pay to reach the shopper the moment purchase intent is identified: sponsored recommendations, sponsored products inside relevant baskets, and ads across screens and other touchpoints.</p>
      </div>
      ${deckPhoto("screens", "A brand’s headphones featured on an interactive store screen as a shopper browses")}
    </div>
  </section>

  <div class="sp-closing">
    <div class="sp-wrap">
      <p>Bring Agile to your stores.</p>
      ${talkLink()}
    </div>
  </div>`;

// Older links (and the previous tab names) still open the matching touchpoint.
const touchpointLinks = new Map([
  ...TOUCHPOINTS.map(({ id }) => [`#${id}`, id]),
  ["#shopper-phone", "mobile"],
  ["#retailer-app", "mobile"],
  ["#interactive-screen", "screens"],
  ["#barcode", "shelf"],
  ["#grocery", "mobile"],
  ["#diy", "mobile"],
  ["#sales-team", "screens"],
  ["#in-store-kiosk", "screens"],
  ["#online", "mobile"],
]);
const anchors = new Map([...touchpointLinks.keys()].map((hash) => [hash, "touchpoints"]));

function selectTab(tab) {
  for (const sibling of tab.parentElement.querySelectorAll('[role="tab"]')) {
    const selected = sibling === tab;
    sibling.setAttribute("aria-selected", String(selected));
    sibling.tabIndex = selected ? 0 : -1;
    document.getElementById(sibling.getAttribute("aria-controls")).hidden = !selected;
  }
}

function selectLinkedTouchpoint() {
  const id = touchpointLinks.get(location.hash);
  const tab = id && document.getElementById(`sol-tab-${id}`);
  if (tab) selectTab(tab);
}

function onKeydown(event) {
  const tab = event.target.closest('[role="tab"]');
  if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
  const index = tabs.indexOf(tab);
  const next = {
    ArrowLeft: tabs[(index - 1 + tabs.length) % tabs.length],
    ArrowRight: tabs[(index + 1) % tabs.length],
    Home: tabs[0],
    End: tabs[tabs.length - 1],
  }[event.key];
  selectTab(next);
  next.focus();
}

addEventListener("hashchange", selectLinkedTouchpoint);

mountRetailPage({
  id: "ag-sol",
  title: "Solutions for Retailers | Agile",
  content,
  anchors,
  onMount(host) {
    host.addEventListener("click", (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) selectTab(tab);
    });
    host.addEventListener("keydown", onKeydown);
    selectLinkedTouchpoint();
  },
});
