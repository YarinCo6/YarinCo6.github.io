import { mountRetailPage } from "./retail-page.js";
import { talkLink } from "./talk-button.js";

const recipePhoto = "/assets/journey/grocery/ginger-soy-stir-fry.jpg";
const projectPhoto = "/assets/solutions-diy-shelf.jpg";
const tivTaamLogo = `<img class="sp-tiv-taam-logo" src="/assets/logo-tivtaam-LRmzJqyL.png" alt="" width="738" height="250" loading="lazy" decoding="async">`;

function itemList(items) {
  return `<ul class="sp-device-list" role="list">${items.map(([name, amount]) => `
    <li><strong>${name}</strong><span>${amount}</span></li>`).join("")}</ul>`;
}

const groceryScreens = [
  { label: "Recipe", body: `
    <p class="sp-message">“What can I make for an Asian-inspired dinner for four?”</p>
    <img class="sp-device-photo" src="${recipePhoto}" alt="Ginger-soy noodles with snap peas and red peppers" width="1050" height="700" loading="lazy" decoding="async">
    <h3>Ginger-soy noodle stir-fry</h3>
    <p class="sp-device-meta">Serves 4 · 25 min</p>` },
  { label: "Basket", body: `
    <h3>Ingredients for four</h3>
    <p class="sp-stock">Available at the example branch</p>
    ${itemList([["Rice noodles", "250 g"], ["Stir-fry vegetables", "500 g"], ["Soy sauce", "1 bottle"], ["Fresh ginger", "1 piece"]])}` },
];

const diyScreens = [
  { label: "Request", body: `
    <p class="sp-message">“I want to put up a shelf.”</p>
    <img class="sp-device-photo" src="${projectPhoto}" alt="A finished oak shelf mounted on a living-room wall" width="1050" height="700" loading="lazy" decoding="async">
    <h3>A plan for your shelf</h3>
    <p class="sp-device-meta">Choose the board, supports and fixings for the wall.</p>` },
  { label: "Kit", body: `
    <h3>Your shelf kit</h3>
    <p class="sp-stock">Available at the example branch</p>
    ${itemList([["Oak shelf board", "1"], ["Shelf brackets", "2"], ["Screws and wall plugs", "1 pack"]])}` },
  { label: "In store", body: `
    <h3>Find your brackets</h3>
    <p class="sp-device-meta">Example store route</p>
    <div class="sp-store-map" aria-hidden="true">
      <span class="sp-map-aisles"></span>
      <span class="sp-map-route"></span>
    </div>
    <p class="sp-aisle"><strong>Aisle 8 · Bay 2</strong><span>Shelf brackets</span></p>` },
];

function phone(id, project, screens, logo = "") {
  return `<div class="sp-device">
    <div class="sp-screen">
      <div class="sp-device-header"><strong class="sp-partner-name">${logo}${project}</strong><span>Agile</span></div>
      <div class="sp-tabs" role="tablist" aria-label="${project} demo">
        ${screens.map(({ label }, index) => `<button type="button" role="tab" id="${id}-tab-${index}" aria-controls="${id}-panel-${index}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join("")}
      </div>
      <div class="sp-panels">
        ${screens.map(({ body }, index) => `<div class="sp-panel" role="tabpanel" id="${id}-panel-${index}" aria-labelledby="${id}-tab-${index}" tabindex="0"${index === 0 ? "" : " hidden"}>${body}</div>`).join("")}
      </div>
    </div>
  </div>`;
}

const content = `
  <section class="sp-hero" aria-labelledby="sp-title">
    <div class="sp-wrap sp-opening">
      <p class="sp-kicker">Solutions for retailers</p>
      <h1 id="sp-title">Build the basket around <em>shopper intent.</em></h1>
      <p class="sp-intro">Agile turns a request in text, voice or a photo into a full basket based on your catalog, pricing and local stock. Give relevant brands a place in the shopping list with Agile’s retail media platform.</p>
    </div>
  </section>

  <section id="grocery" class="sp-chapter sp-grocery" aria-labelledby="sp-grocery-title">
    <div class="sp-wrap sp-chapter-grid">
      <div class="sp-copy">
        <p class="sp-kicker">Grocery</p>
        <h2 id="sp-grocery-title">From an Asian recipe to a full basket.</h2>
        <p>Help shoppers decide what to cook and find every ingredient in your local assortment. The recipe gives relevant brands a place in the shopping list while the shopper is choosing what to buy.</p>
        <p class="sp-project"><strong class="sp-partner-name">${tivTaamLogo}TIV TAAM</strong><span>Project preview</span></p>
      </div>
      <div class="sp-scene">
        <img class="sp-scene-photo" src="${recipePhoto}" alt="" width="1050" height="700" loading="lazy" decoding="async">
        ${phone("grocery", "TIV TAAM", groceryScreens, tivTaamLogo)}
      </div>
    </div>
  </section>

  <section id="diy" class="sp-chapter sp-diy" aria-labelledby="sp-diy-title">
    <div class="sp-wrap sp-chapter-grid">
      <div class="sp-copy">
        <p class="sp-kicker">DIY</p>
        <h2 id="sp-diy-title">From a home project to the right aisle.</h2>
        <p>Turn a request or a photo into a plan and a basket of compatible parts. Check the kit against branch stock and guide the shopper to where each item is kept in store.</p>
        <p class="sp-project"><strong>ACE</strong><span>Project preview</span></p>
      </div>
      <div class="sp-scene">
        <img class="sp-scene-photo" src="${projectPhoto}" alt="" width="1050" height="700" loading="lazy" decoding="async">
        ${phone("diy", "ACE", diyScreens)}
      </div>
    </div>
  </section>

  <div class="sp-closing">
    <div class="sp-wrap">
      <p>Bring Agile to your stores.</p>
      ${talkLink()}
    </div>
  </div>`;

const previousAnchors = new Map([
  ["#sales-team", "diy"],
  ["#in-store-kiosk", "diy"],
  ["#online", "grocery"],
]);

function selectTab(tab) {
  for (const sibling of tab.parentElement.querySelectorAll('[role="tab"]')) {
    const selected = sibling === tab;
    sibling.setAttribute("aria-selected", String(selected));
    sibling.tabIndex = selected ? 0 : -1;
    document.getElementById(sibling.getAttribute("aria-controls")).hidden = !selected;
  }
}

function onClick(event) {
  const tab = event.target.closest('[role="tab"]');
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

mountRetailPage({
  id: "ag-sol",
  title: "Solutions for Retailers | Agile",
  content,
  anchors: previousAnchors,
  onMount(host) {
    host.addEventListener("click", onClick);
    host.addEventListener("keydown", onKeydown);
  },
});
