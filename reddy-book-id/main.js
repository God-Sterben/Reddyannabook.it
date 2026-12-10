/* Lightweight progressive enhancements (<1.5 KB):
   - Accessible mobile navigation drawer (aria-expanded, Esc, backdrop)
   - Header scroll elevation + Back-to-top visibility via IntersectionObserver */
(() => {
  const header = document.querySelector(".site-header");
  const sentinel = document.querySelector("#top-sentinel");
  const backToTop = document.querySelector(".back-to-top");

  if (sentinel && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolled = !entry.isIntersecting;
        header?.classList.toggle("is-scrolled", scrolled);
        backToTop?.classList.toggle("is-visible", scrolled);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
  }

  const openBtn = document.querySelector("#mobile-menu-open");
  const closeBtn = document.querySelector("#mobile-menu-close");
  const drawer = document.querySelector("#mobile-drawer");
  const backdrop = document.querySelector("#mobile-drawer-backdrop");

  if (!openBtn || !drawer) return;

  const setDrawerState = (open, restoreFocus = true) => {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      closeBtn?.focus();
    } else if (restoreFocus) {
      openBtn.focus();
    }
  };

  openBtn.addEventListener("click", () => setDrawerState(true));
  closeBtn?.addEventListener("click", () => setDrawerState(false));
  backdrop?.addEventListener("click", () => setDrawerState(false));

  drawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) setDrawerState(false, false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setDrawerState(false);
    }
  });

  window.matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
    if (event.matches && drawer.classList.contains("is-open")) {
      setDrawerState(false, false);
    }
  });
})();
