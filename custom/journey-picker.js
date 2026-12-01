export function mountJourneyPicker(root, { initialJourney, onJourneyChange }) {
  let journey = initialJourney;
  root.innerHTML = `<div class="ag-wrap aj-wrap"><div class="aj-panel">
    <h2>Explore a shopping journey</h2>
    <div class="aj-choices" role="group" aria-label="Shopping journey">
      <button class="aj-choice" type="button" data-aj-journey="grocery" aria-controls="ag-grocery">Grocery</button>
      <span class="aj-divider" aria-hidden="true">/</span>
      <button class="aj-choice" type="button" data-aj-journey="diy" aria-controls="ag-diy">DIY</button>
    </div>
  </div></div>`;

  const choices = root.querySelectorAll("[data-aj-journey]");

  function updateControls() {
    choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice.dataset.ajJourney === journey)));
  }

  function selectJourney(next, animate = false) {
    if (next === journey) return;
    journey = next;
    updateControls();
    onJourneyChange(journey, animate);
  }

  choices.forEach((choice) => choice.addEventListener("click", () => selectJourney(choice.dataset.ajJourney, true)));
  updateControls();
  onJourneyChange(journey, false);
  return selectJourney;
}

function snapshotBackdrop(stage) {
  const layer = document.createElement("div");
  layer.className = "aj-backdrop-ghost";
  layer.setAttribute("aria-hidden", "true");
  for (const part of stage.querySelectorAll(".jr-environment > .jr-bgs > .jr-bg.on, .jr-environment > .jr-shade")) {
    const clone = part.cloneNode(false);
    const style = getComputedStyle(part);
    for (const property of ["top", "right", "bottom", "left", "background", "mask-image", "transform", "filter", "opacity"]) {
      clone.style.setProperty(property, style.getPropertyValue(property));
    }
    layer.append(clone);
  }
  return layer;
}

export function animateJourneySwitch(previous, next, picker, activate, onFinish) {
  const oldPhone = previous.querySelector(".jr-phone-wrap");
  const from = oldPhone.getBoundingClientRect();
  if (!from.width || from.top >= innerHeight || from.bottom <= 0) {
    activate();
    return null;
  }

  const backdrop = snapshotBackdrop(previous.querySelector(".jr-stage"));
  const previousPose = getComputedStyle(oldPhone.querySelector(".jr-phone")).transform;
  const oldScreen = oldPhone.querySelector(".jr-screen").cloneNode(true);
  oldScreen.classList.add("aj-screen-ghost");
  oldScreen.setAttribute("aria-hidden", "true");

  activate();
  const stage = next.querySelector(".jr-stage");
  const phone = stage.querySelector(".jr-phone-wrap");
  const device = phone.querySelector(".jr-phone");
  const nextPose = getComputedStyle(device).transform;
  const to = phone.getBoundingClientRect();
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  const direction = next.id === "ag-diy" ? 1 : -1;
  const stacked = innerWidth <= 900;
  const arcX = stacked ? direction * Math.min(35, Math.max(15, (innerWidth - to.width) / 2 - 5)) : dx * .37;
  const tilt = direction * (stacked ? 2 : 3);
  const timing = { duration: 780, fill: "both" };

  phone.classList.add("aj-moving-phone");
  device.append(oldScreen);
  stage.append(backdrop);

  const movement = phone.animate([
    { transform: `translate3d(${dx}px,${dy}px,0) scale(${from.width / to.width},${from.height / to.height})`, easing: "cubic-bezier(.32,.13,.31,.98)" },
    { transform: `translate3d(${arcX}px,${dy * .4 - 16}px,0) rotate(${tilt}deg) scale(1.02)`, offset: .56, easing: "cubic-bezier(.26,.64,.36,1)" },
    { transform: "translate3d(0,0,0) rotate(0) scale(1)" },
  ], timing);
  const effects = [
    movement,
    device.animate([
      { transform: previousPose, easing: "cubic-bezier(.32,.13,.31,.98)" },
      { transform: `rotateY(${stacked ? 0 : direction * 6}deg) rotateX(4deg)`, offset: .48, easing: "cubic-bezier(.26,.64,.36,1)" },
      { transform: nextPose },
    ], timing),
    backdrop.animate([{ opacity: 1 }, { opacity: 1, offset: .14 }, { opacity: 0 }], timing),
    oldScreen.animate([{ opacity: 1 }, { opacity: 1, offset: .34 }, { opacity: 0, offset: .73 }, { opacity: 0 }], timing),
    picker.querySelector(".aj-panel").animate([
      { opacity: .42, transform: `translateX(${stacked ? 0 : direction * 14}px) translateY(8px)` },
      { opacity: 1, transform: "translateY(0)" },
    ], { duration: 430, easing: "cubic-bezier(.22,.7,.24,1)", fill: "both" }),
  ];

  function cleanUp() {
    movement.onfinish = null;
    effects.forEach((effect) => effect.cancel());
    phone.classList.remove("aj-moving-phone");
    oldScreen.remove();
    backdrop.remove();
  }

  movement.onfinish = () => {
    cleanUp();
    onFinish();
  };
  return cleanUp;
}
