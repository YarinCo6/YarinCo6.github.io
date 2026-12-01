import { getReloadPosition } from "./scroll-position.js";

const root = document.getElementById("root");
const siteTitle = document.title;

function followInternalLink(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a[data-retail-link]");
  if (!link || link.origin !== location.origin) return;
  event.preventDefault();
  history.pushState({}, "", link.pathname + link.search + link.hash);
  dispatchEvent(new PopStateEvent("popstate"));
}

export function mountRetailPage({ id, title, content, anchors, onMount }) {
  let host = null;

  function followAnchor() {
    if (!host?.isConnected || getReloadPosition()) return;
    const hash = location.hash;
    const target = document.getElementById(anchors?.get(hash) ?? hash.slice(1));
    if (!target || !host.contains(target)) return;
    requestAnimationFrame(() => {
      if (target.isConnected && location.hash === hash) target.scrollIntoView({ behavior: "instant" });
    });
  }

  function mount() {
    const next = document.getElementById(id);
    if (next === host) return;
    host = next;
    if (!host) {
      if (document.title === title) document.title = siteTitle;
      return;
    }
    document.title = title;
    host.innerHTML = content;
    host.addEventListener("click", followInternalLink);
    onMount?.(host);
    followAnchor();
  }

  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  addEventListener("hashchange", followAnchor);
  mount();
}
