import { mountRetailPage } from "./retail-page.js";

mountRetailPage({
  id: "ag-cases",
  title: "Case Studies | Agile",
  anchors: new Map([["#reel-0", "tiv-taam"], ["#reel-1", "ace"]]),
  content: `
    <section class="sp-hero cs-hero" aria-labelledby="cs-title">
      <div class="sp-wrap">
        <h1 id="cs-title">Case <em>studies</em></h1>
        <p class="sp-intro">Two project previews show how retailers are turning what shoppers want to do into a complete basket.</p>
      </div>
    </section>

    <section id="tiv-taam" class="sp-chapter sp-grocery cs-story" aria-labelledby="cs-tiv-taam">
      <div class="sp-wrap sp-chapter-grid">
        <div class="sp-copy">
          <p class="sp-kicker">Grocery · Project preview</p>
          <h2 id="cs-tiv-taam">Tiv Taam</h2>
          <p>The planned recipe experience begins with an Asian dish. It turns the recipe into a list of ingredients matched to Tiv Taam’s assortment and local stock.</p>
          <p class="cs-detail">The list also gives relevant brands a place to reach shoppers as they choose ingredients.</p>
          <a class="cs-link" href="/solutions#grocery" data-retail-link>Explore the Grocery demo</a>
        </div>
        <figure class="cs-photo">
          <img src="/assets/journey/grocery/retail-media-basket.jpg" alt="A shopping basket with rice noodles, snap peas and peppers" width="1050" height="700" loading="lazy" decoding="async">
          <span class="cs-basket-sauce"><img src="/assets/journey/grocery/soy-sauce.png" alt="Soy sauce" width="192" height="192" loading="lazy" decoding="async"></span>
          <figcaption>From a recipe to the ingredients for dinner.</figcaption>
        </figure>
      </div>
    </section>

    <section id="ace" class="sp-chapter sp-diy cs-story" aria-labelledby="cs-ace">
      <div class="sp-wrap sp-chapter-grid">
        <div class="sp-copy">
          <p class="sp-kicker">DIY · Project preview</p>
          <h2 id="cs-ace">ACE</h2>
          <p>A shopper describes a job or shares a photo. The planned experience turns it into a project plan, matches compatible parts to ACE’s catalog and checks availability by store.</p>
          <p class="cs-detail">The shopper can then follow directions to the aisle and shelf for each part.</p>
          <a class="cs-link" href="/solutions#diy" data-retail-link>Explore the DIY demo</a>
        </div>
        <figure class="cs-photo">
          <img src="/assets/journey/shelf-workbench.jpg" alt="A shelf board, two metal brackets and screws arranged on a workbench" width="1050" height="700" loading="lazy" decoding="async">
          <figcaption class="cs-aisle-note"><small>Example pick location</small><strong>Aisle 8 · Bay 2</strong><span>Shelf brackets</span></figcaption>
        </figure>
      </div>
    </section>`,
});
