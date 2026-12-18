(() => {
  const header = document.querySelector('.site-header');
  const topSentinel = document.getElementById('top-sentinel');
  const progressBar = document.getElementById('scroll-progress-bar');

  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');

  const dropdownItem = document.querySelector('.nav-dropdown');
  const dropdownTrigger = dropdownItem ? dropdownItem.querySelector(':scope > .nav-link') : null;

  // Toggle .is-scrolled via IntersectionObserver on #top-sentinel
  if (header && topSentinel && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        header.classList.toggle('is-scrolled', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(topSentinel);
  }

  // Update top scroll progress beam
  const updateProgress = () => {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  // Keep aria-expanded synced on desktop dropdown hover/focus
  if (dropdownItem && dropdownTrigger) {
    const setExpanded = (expanded) => {
      dropdownTrigger.setAttribute('aria-expanded', String(expanded));
    };
    dropdownItem.addEventListener('mouseenter', () => setExpanded(true));
    dropdownItem.addEventListener('mouseleave', () => setExpanded(false));
    dropdownItem.addEventListener('focusin', () => setExpanded(true));
    dropdownItem.addEventListener('focusout', (event) => {
      if (!dropdownItem.contains(event.relatedTarget)) {
        setExpanded(false);
      }
    });
  }

  // Mobile navigation drawer state & focus/modality management
  const setDrawerOpen = (isOpen) => {
    if (!drawer || !openBtn) return;

    const wasOpen = drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    drawer.inert = !isOpen;
    openBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (header) {
      header.inert = isOpen;
    }

    if (isOpen && closeBtn) {
      closeBtn.focus({ preventScroll: true });
    } else if (wasOpen && !isOpen) {
      openBtn.focus({ preventScroll: true });
    }
  };

  if (drawer) {
    drawer.inert = true;
  }

  if (openBtn && drawer) {
    openBtn.addEventListener('click', () => setDrawerOpen(true));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => setDrawerOpen(false));
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => setDrawerOpen(false));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // Automatically close drawer if viewport widens to desktop layout
  const desktopQuery = window.matchMedia('(min-width: 1024px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });
})();
