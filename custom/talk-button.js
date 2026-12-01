export const talkButton = {
  label: "Let's Talk",
  className: "ag-talk-button inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg h-10 px-5 py-2 relative overflow-hidden group whitespace-nowrap",
  labelClass: "relative z-10",
  shineClass: "absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent",
};

export function talkLink() {
  return `<a class="${talkButton.className}" href="/contact" data-retail-link><span class="${talkButton.labelClass}">${talkButton.label}</span><span class="${talkButton.shineClass}" aria-hidden="true"></span></a>`;
}
