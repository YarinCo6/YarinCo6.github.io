import { mountRetailPage } from "./retail-page.js";

mountRetailPage({
  id: "ag-cases",
  title: "Case Studies | Agile",
  anchors: new Map([["#reel-0", "tiv-taam"], ["#reel-1", "diy"]]),
  content: `
    <section class="sp-hero cs-hero" aria-labelledby="cs-title">
      <div class="sp-wrap">
        <h1 id="cs-title">Case <em>studies</em></h1>
        <p class="sp-intro">See how shopper intent turns into a full basket in a Grocery project preview and a DIY concept demo.</p>
      </div>
    </section>

    <section id="tiv-taam" class="sp-chapter sp-grocery cs-story" aria-labelledby="cs-tiv-taam">
      <div class="sp-wrap sp-chapter-grid">
        <div class="sp-copy">
          <p class="sp-kicker">Grocery · Project preview</p>
          <h2 class="cs-partner" id="cs-tiv-taam">TIV TAAM <img class="sp-tiv-taam-logo" src="/assets/logo-tivtaam-LRmzJqyL.png" alt="" width="738" height="250" loading="lazy" decoding="async"></h2>
          <p>The planned recipe experience begins with an Asian dish. It turns the recipe into a list of ingredients matched to TIV TAAM’s assortment and local stock.</p>
          <p class="cs-detail">The list also gives relevant brands a place to reach shoppers as they choose ingredients.</p>
        </div>
        <figure class="cs-photo">
          <img src="/assets/case-tiv-taam-prep.jpg" alt="Fresh ingredients being prepared for a ginger noodle dish" width="1050" height="700" loading="lazy" decoding="async">
          <figcaption>From a recipe to the ingredients for dinner.</figcaption>
        </figure>
      </div>
    </section>

    <section id="diy" class="sp-chapter sp-diy cs-story" aria-labelledby="cs-diy-title">
      <div class="sp-wrap sp-chapter-grid">
        <div class="sp-copy">
          <p class="sp-kicker">DIY · Concept demo</p>
          <h2 id="cs-diy-title">From a project plan to the right shelf.</h2>
          <p>A shopper describes a job or shares a photo. The demo turns the request into a project plan, matches compatible parts to a retailer’s catalog and checks availability by store.</p>
          <p class="cs-detail">The shopper can then follow directions to the aisle and shelf for each part.</p>
          <a class="cs-link" href="/#ag-diy" data-retail-link>Explore the DIY demo</a>
        </div>
        <figure class="cs-photo">
          <img src="/assets/case-diy-aisle.jpg" alt="An illustrative hardware store aisle with shelves of brackets and fasteners" width="1050" height="700" loading="lazy" decoding="async">
          <figcaption class="cs-aisle-note"><small>Example pick location</small><strong>Aisle 8 · Bay 2</strong><span>Shelf brackets</span></figcaption>
        </figure>
      </div>
    </section>`,
});
