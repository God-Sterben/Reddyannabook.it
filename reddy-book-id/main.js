/* Lightweight progressive enhancements:
   - Mobile drawer, scroll progress, back-to-top sentinel, active TOC, tabs, and smooth card scroll-reveals */
(() => {
  document.documentElement.classList.add("js-ready");

  const header = document.querySelector(".site-header");
  const sentinel = document.querySelector("#top-sentinel");
  const backToTop = document.querySelector(".back-to-top");
  const progressBar = document.querySelector(".reading-progress");
  const tocPills = document.querySelectorAll(".toc-pill[href^='#']");

  if (sentinel && "IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        const scrolled = !entry.isIntersecting;
        header?.classList.toggle("is-scrolled", scrolled);
        backToTop?.classList.toggle("is-visible", scrolled);
        if (!scrolled && tocPills.length) {
          tocPills.forEach((p, idx) => p.classList.toggle("is-active", idx === 0));
        }
      },
      { threshold: 0 }
    ).observe(sentinel);
  }

  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.setProperty("--scroll-progress", ratio.toFixed(4));
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  if (tocPills.length && "IntersectionObserver" in window) {
    const linkById = new Map();
    tocPills.forEach((pill) => linkById.set(pill.getAttribute("href").slice(1), pill));
    const secObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tocPills.forEach((p) => p.classList.remove("is-active"));
            linkById.get(entry.target.id)?.classList.add("is-active");
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    linkById.forEach((_, id) => {
      const sec = document.getElementById(id);
      if (sec) secObserver.observe(sec);
    });
  }

  // Smooth staggered scroll-reveal on cards & interactive boxes
  const revealTargets = document.querySelectorAll(
    ".card-box, .category-card, .safety-card, .tab-shell, .legal-charter, .conclusion-card, .faq-item"
  );
  if (revealTargets.length) {
    revealTargets.forEach((el, idx) => {
      el.classList.add("reveal-item");
      el.style.setProperty("--reveal-delay", `${(idx % 3) * 70}ms`);
    });

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -30px 0px", threshold: 0.05 }
      );
      revealTargets.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-revealed");
        } else {
          revealObserver.observe(el);
        }
      });
    } else {
      revealTargets.forEach((el) => el.classList.add("is-revealed"));
    }
  }

  // Accessible Tabs (Section 5: Registration vs Login)
  const tabs = [...document.querySelectorAll("[role='tab']")];
  if (tabs.length) {
    const activateTab = (nextTab) => {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const dir = event.key === "ArrowRight" ? 1 : -1;
          const next = tabs[(idx + dir + tabs.length) % tabs.length];
          activateTab(next);
          next.focus();
        }
      });
    });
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
    if (open) closeBtn?.focus();
    else if (restoreFocus) openBtn.focus();
  };

  openBtn.addEventListener("click", () => setDrawerState(true));
  closeBtn?.addEventListener("click", () => setDrawerState(false));
  backdrop?.addEventListener("click", () => setDrawerState(false));
  drawer.addEventListener("click", (e) => {
    if (e.target.closest("a")) setDrawerState(false, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawerState(false);
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
    if (e.matches && drawer.classList.contains("is-open")) setDrawerState(false, false);
  });
})();
