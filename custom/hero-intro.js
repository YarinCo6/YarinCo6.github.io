const backdrop = `<div class="ah-backdrop" aria-hidden="true">
  <div class="ah-surface ah-surface-upper"></div>
  <div class="ah-surface ah-surface-lower"></div>
</div>`;

export function mountHeroIntro(stage) {
  if (stage.querySelector(".ah-backdrop")) return;
  stage.insertAdjacentHTML("afterbegin", backdrop);
  const copy = stage.querySelector(".ah-copy");
  copy.insertAdjacentHTML("afterbegin", '<div class="ah-scope">For grocery and DIY retailers</div>');

  const lead = copy.querySelector("p")?.firstChild;
  const company = "AGILE ";
  if (lead?.nodeType === Node.TEXT_NODE && lead.data.startsWith(company)) {
    const logo = new Image(930, 300);
    logo.className = "ah-brand-logo";
    logo.src = "/assets/agile-logo-C9QKk4Pb.svg";
    logo.alt = "Agile";
    lead.replaceData(0, company.length, "\u00a0");
    lead.before(logo);
  }
}
