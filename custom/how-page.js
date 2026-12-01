import { mountRetailPage } from "./retail-page.js";
import { talkLink } from "./talk-button.js";

mountRetailPage({
  id: "ag-how",
  title: "How It Works | Agile",
  content: `
    <section class="sp-hero hw-hero" aria-labelledby="hw-title">
      <div class="sp-wrap">
        <p class="sp-kicker">How it works</p>
        <h1 id="hw-title">From your store systems <em>to the shopper’s phone.</em></h1>
        <p class="sp-intro">Agile uses your catalog, prices and branch stock to turn a request in text, voice or a photo into a full basket. It works with the mobile channels you already have.</p>
      </div>
    </section>

    <section class="hw-rollout" id="the-week" aria-labelledby="hw-rollout-title">
      <div class="sp-wrap hw-layout">
        <div class="sp-copy hw-copy">
          <h2 id="hw-rollout-title">Roll out with the systems you have.</h2>
          <p>Start with a structured catalog, prices, stock and store locations. If a loyalty app is part of the journey, connect it through your existing interfaces.</p>
          <p class="hw-hardware">No new hardware required.</p>
        </div>
        <ol class="hw-steps" role="list">
          <li>
            <h3>Connect your retail data</h3>
            <p>Map the catalog, prices and branch inventory. Add store maps and product locations for in-store guidance.</p>
          </li>
          <li>
            <h3>Configure the shopping journey</h3>
            <p>Set up Grocery or DIY, product recommendations and relevant brand offers around your assortment.</p>
          </li>
          <li>
            <h3>Test in store and launch</h3>
            <p>Validate availability and shelf locations, test with store teams, train staff and monitor the rollout.</p>
          </li>
        </ol>
      </div>
    </section>

    <div class="sp-closing">
      <div class="sp-wrap">
        <p>Plan a rollout for your stores.</p>
        ${talkLink()}
      </div>
    </div>`,
});
