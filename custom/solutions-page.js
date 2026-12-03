import { mountRetailPage } from "./retail-page.js";
import { talkLink } from "./talk-button.js";

const appPreview = `<figure class="sol-visual sol-visual-app" aria-label="An example of shopping guidance in a retailer’s app">
  <div class="sp-device">
    <div class="sp-screen">
      <div class="sp-device-header"><strong>Your store</strong><span>Member app</span></div>
      <div class="sol-phone-content">
        <p class="sp-message">I want to put up a shelf.</p>
        <h3>Your shelf kit</h3>
        <p class="sol-phone-stock">Available at your branch</p>
        <ul class="sp-device-list">
          <li><strong>Shelf board</strong><span>Aisle 5</span></li>
          <li><strong>Wall brackets</strong><span>Aisle 8</span></li>
          <li><strong>Screws and wall plugs</strong><span>Aisle 8</span></li>
        </ul>
      </div>
    </div>
  </div>
</figure>`;

const mobilePreview = `<figure class="sol-visual sol-visual-phone" aria-label="An example of the shopping assistant in a mobile browser">
  <div class="sp-device">
    <div class="sp-screen">
      <div class="sp-device-header"><strong>Shopping assistant</strong><span>Mobile web</span></div>
      <div class="sol-phone-content">
        <h3>What are you shopping for?</h3>
        <p class="sol-phone-input">Text <span>·</span> Voice <span>·</span> Photo</p>
        <p class="sp-message">I’m making tacos for four.</p>
        <p class="sol-phone-reply">Here’s what you’ll need, matched to your local store.</p>
        <ul class="sp-device-list">
          <li><strong>Corn tortillas</strong><span>Aisle 3</span></li>
          <li><strong>Black beans</strong><span>Aisle 4</span></li>
          <li><strong>Tomato salsa</strong><span>Aisle 4</span></li>
        </ul>
      </div>
    </div>
  </div>
</figure>`;

const TOUCHPOINTS = [
  {
    id: "barcode",
    label: "In-store barcode",
    title: "Scan in store. Start on your phone.",
    description: "A shopper scans a barcode on store signage and opens a shopping assistant for that branch. From there, they can describe what they need, build a basket and find the items in store.",
    visual: `<figure class="sol-visual sol-visual-image">
      <img src="/assets/solutions-barcode-scan.jpg" width="1100" height="825" alt="A shopper using a phone to scan a barcode on store signage" decoding="async">
    </figure>`,
  },
  {
    id: "retailer-app",
    label: "Retailer’s app",
    title: "Shopping guidance inside your app.",
    description: "Add intent search, recommendations and complete baskets to the loyalty app your shoppers already use. The experience can draw on branch stock, current prices and relevant member offers.",
    visual: appPreview,
  },
  {
    id: "shopper-phone",
    label: "Shopper’s phone",
    title: "Start in a mobile browser.",
    description: "At home or in store, shoppers can open the assistant on their phone and start with text, voice or a photo. They can take the resulting basket into the store with them.",
    visual: mobilePreview,
  },
  {
    id: "interactive-screen",
    label: "Interactive screen",
    title: "In-store help at the point of choice.",
    description: "On an interactive store screen, shoppers can describe what they need, compare products and see where to find the right items. Recommendations use the retailer’s catalog and branch availability.",
    visual: `<figure class="sol-visual sol-visual-image sol-visual-kiosk">
      <img src="/assets/solutions-kiosk-Cryjb-v-.png" width="1536" height="1024" alt="An interactive product discovery screen on the floor of an electronics store" loading="lazy" decoding="async">
    </figure>`,
  },
];

const content = `
  <section class="sp-hero sol-hero" aria-labelledby="sp-title">
    <div class="sp-wrap">
      <p class="sp-kicker">Solutions for retailers</p>
      <h1 id="sp-title">One platform. <em>Four ways to shop.</em></h1>
      <p class="sp-intro">Turn what shoppers want to do into a full basket across the channels they already use, with your catalog, prices and local stock.</p>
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
        <p>Agile understands what the shopper is trying to do and matches it against your assortment, prices, inventory and store locations. The same logic serves the phone, the app and the store screen.</p>
      </div>
      <ol class="sol-flow" role="list">
        <li><strong>Shopper intent</strong><span>A request in text, voice or a photo</span></li>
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
        <p>Brands can pay to feature relevant products and offers as shoppers build their baskets. The retailer can place those offers in its app, on store screens or in the mobile journey after a scan.</p>
      </div>
      <figure class="sol-offer" aria-label="Example of a brand offer in a recipe basket">
        <div class="sol-receipt">
          <h3>Taco night for four</h3>
          <ul class="sol-receipt-items">
            <li><span>Corn tortillas</span><span>1 pack</span></li>
            <li><span>Black beans</span><span>2 cans</span></li>
            <li class="sol-offer-row"><strong>Tomato salsa</strong><span>Brand offer</span></li>
            <li><span>Fresh limes</span><span>2 pcs</span></li>
          </ul>
        </div>
      </figure>
    </div>
  </section>

  <div class="sp-closing">
    <div class="sp-wrap">
      <p>Bring Agile to your stores.</p>
      ${talkLink()}
    </div>
  </div>`;

const touchpointLinks = new Map([
  ...TOUCHPOINTS.map(({ id }) => [`#${id}`, id]),
  ["#grocery", "shopper-phone"],
  ["#diy", "retailer-app"],
  ["#sales-team", "interactive-screen"],
  ["#in-store-kiosk", "interactive-screen"],
  ["#online", "shopper-phone"],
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
