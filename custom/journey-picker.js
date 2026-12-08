// "Explore a shopping journey": the phone waits in the middle in the site's own colors, with
// Grocery on its left and DIY on its right. Picking one sends the phone to that side
// (see .aj-neutral in journey-picker.css and choose() in scale-section.js).
export function mountJourneyPicker(root, { onChoose }) {
  root.innerHTML = `<div class="ag-wrap aj-wrap">
    <div class="aj-panel"><h2>Explore a shopping journey</h2></div>
    <div class="aj-choices" role="group" aria-label="Shopping journey">
      <button class="aj-choice" type="button" data-aj-journey="grocery" aria-controls="ag-grocery">Grocery</button>
      <span class="aj-divider" aria-hidden="true">/</span>
      <button class="aj-choice" type="button" data-aj-journey="diy" aria-controls="ag-diy">DIY</button>
    </div>
  </div>`;

  const choices = root.querySelectorAll("[data-aj-journey]");
  choices.forEach((choice) => choice.addEventListener("click", () => onChoose(choice.dataset.ajJourney)));

  return function showChoice(journey) {
    choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice.dataset.ajJourney === journey)));
  };
}

// The phone's first screen before a journey is picked: the site's green, the Agile mark.
export const neutralScreen = `<div class="aj-neutral-screen" aria-hidden="true">
  <img src="/assets/agile-logo-C9QKk4Pb.svg" alt="" width="930" height="300">
  <span>Grocery or DIY?</span>
</div>`;
