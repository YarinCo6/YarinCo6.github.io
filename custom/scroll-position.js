const key = "agile-reload-position";

function pageUrl() {
  // GitHub Pages adds a trailing slash when opening a route's static directory.
  const path = location.pathname.replace(/\/+$/, "") || "/";
  return location.origin + path + location.search + location.hash;
}

function readPosition() {
  if (performance.getEntriesByType("navigation")[0]?.type !== "reload") return null;
  try {
    const position = JSON.parse(sessionStorage.getItem(key));
    return position?.url === pageUrl() && Number.isFinite(position.top) ? position : null;
  } catch {
    return null;
  }
}

let pending = readPosition();

export function getReloadPosition() {
  return pending?.url === pageUrl() ? pending : null;
}

addEventListener("pagehide", () => {
  if (getReloadPosition()) return;
  const navHeight = document.querySelector(".ag-site-nav")?.offsetHeight ?? 0;
  const atTop = document.elementFromPoint(innerWidth / 2, Math.min(navHeight + 1, innerHeight - 1));
  const section = atTop?.closest("main > [id], main section[id]");
  const anchor = section?.id && !section.closest(".ah-hero") ? section : null;
  try {
    sessionStorage.setItem(key, JSON.stringify({
      url: pageUrl(),
      top: scrollY,
      anchor: anchor ? { id: anchor.id, offset: -anchor.getBoundingClientRect().top } : null,
      journey: document.querySelector(".aj-experience")?.dataset.journey,
    }));
  } catch {
    // Browser storage can be disabled.
  }
});

if (pending) restoreReload();

function restoreReload() {
  const root = document.getElementById("root");
  const html = document.documentElement;
  const previousRestoration = history.scrollRestoration;
  const previousAnchor = html.style.overflowAnchor;
  const home = location.pathname === "/" || location.pathname === "/index.html";
  history.scrollRestoration = "manual";
  html.style.overflowAnchor = "none";

  let frame = 0;
  let quiet = 0;
  const observer = new ResizeObserver(schedule);
  const deadline = setTimeout(() => {
    apply(true);
    finish();
  }, 2400);

  function apply(last = false) {
    const position = getReloadPosition();
    if (!position) return false;
    const anchor = position.anchor && document.getElementById(position.anchor.id);
    const top = anchor ? anchor.getBoundingClientRect().top + scrollY
      + Math.min(position.anchor.offset, anchor.offsetHeight - 1) : position.top;
    const page = document.scrollingElement;
    const limit = page.scrollHeight - page.clientHeight;
    if (!last && (position.anchor && !anchor || top > limit + 1
      || (home && !root.querySelector(".ah-hero.ah-ready")))) return false;
    scrollTo({ top, behavior: "instant" });
    return true;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      apply();
    });
    clearTimeout(quiet);
    quiet = setTimeout(() => {
      if (apply()) finish();
    }, 200);
  }

  function finish() {
    observer.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(quiet);
    clearTimeout(deadline);
    removeEventListener("wheel", finish);
    removeEventListener("touchstart", finish);
    html.style.overflowAnchor = previousAnchor;
    history.scrollRestoration = previousRestoration;
    pending = null;
  }

  observer.observe(root);
  addEventListener("wheel", finish, { passive: true });
  addEventListener("touchstart", finish, { passive: true });
  schedule();
}
