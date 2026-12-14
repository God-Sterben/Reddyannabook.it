(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* 1. Market Preview Switcher (Syncs visual artwork + telemetry per sport) */
  const MARKETS = {
    cricket: {
      img: 'assets/cricket-exchange.jpg',
      alt: 'Cricket Exchange night stadium pitch with wooden stumps and red leather cricket ball',
      lobby: 'IPL, ICC & Toss Exchange',
      speed: 'Ball-by-Ball Live',
      settlement: '0% Fee Direct UPI'
    },
    football: {
      img: 'assets/football-exchange.jpg',
      alt: 'International Football match ball on European night stadium turf',
      lobby: 'FIFA, UCL & Premier League',
      speed: 'Real-Time Momentum',
      settlement: 'Instant UPI & Bank'
    },
    tennis: {
      img: 'assets/tennis-kabaddi.jpg',
      alt: 'Tennis and Kabaddi floodlit night arena court',
      lobby: 'Grand Slams & Pro Kabaddi',
      speed: 'Set & Raid Live Sync',
      settlement: 'Unified Master Wallet'
    },
    casino: {
      img: 'assets/live-casino.jpg',
      alt: 'VIP Live Dealer Casino crimson felt table with cards and roulette wheel',
      lobby: 'Teen Patti, Andar Bahar & Roulette',
      speed: '24/7 HD Live Dealers',
      settlement: '2-Min Credit Setup'
    }
  };

  const marketTabs = document.querySelectorAll('.market-tab');
  const heroImg = document.getElementById('hero-market-img');
  const lobbyEl = document.getElementById('telemetry-lobby');
  const speedEl = document.getElementById('telemetry-speed');
  const settlementEl = document.getElementById('telemetry-settlement');

  marketTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.market;
      const data = MARKETS[key];
      if (!data || !heroImg) return;

      marketTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      heroImg.classList.add('is-switching');
      heroImg.src = data.img;
      heroImg.alt = data.alt;
      lobbyEl.textContent = data.lobby;
      speedEl.textContent = data.speed;
      settlementEl.textContent = data.settlement;

      window.setTimeout(() => {
        heroImg.classList.remove('is-switching');
      }, 150);
    });
  });

  /* 2. Master Pass Wallet Chips Interaction */
  const walletChips = document.querySelectorAll('.wallet-chip');
  walletChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      walletChips.forEach((btn) => btn.classList.toggle('is-active', btn === chip));
    });
  });

  /* 3. Live Ticker Pause / Play Toggle */
  const tickerBar = document.getElementById('ticker-bar');
  const tickerToggle = document.getElementById('ticker-toggle');

  if (tickerBar && tickerToggle) {
    tickerToggle.addEventListener('click', () => {
      const paused = tickerBar.classList.toggle('is-paused');
      tickerToggle.textContent = paused ? 'Play' : 'Pause';
      tickerToggle.setAttribute('aria-pressed', String(paused));
    });
  }

  /* 4. Desktop Dropdown Accessibility */
  const dropdown = document.querySelector('[data-dropdown]');
  if (dropdown) {
    const trigger = dropdown.querySelector('.nav-dropdown-trigger');

    const setDropdown = (open) => {
      dropdown.classList.toggle('is-open', open);
      if (trigger) trigger.setAttribute('aria-expanded', String(open));
    };

    if (trigger) {
      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        setDropdown(!dropdown.classList.contains('is-open'));
      });
    }

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        setDropdown(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDropdown(false);
      }
    });
  }

  /* 5. Mobile Navigation Drawer */
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');

  const setDrawer = (open, restoreFocus = false) => {
    if (!drawer || !backdrop || !openBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    document.body.classList.toggle('drawer-open', open);

    if (open && closeBtn) {
      closeBtn.focus();
    } else if (!open && restoreFocus) {
      openBtn.focus();
    }
  };

  if (openBtn && closeBtn && drawer && backdrop) {
    openBtn.addEventListener('click', () => setDrawer(true));
    closeBtn.addEventListener('click', () => setDrawer(false, true));
    backdrop.addEventListener('click', () => setDrawer(false, true));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false, false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawer(false, true);
      }
    });
  }

  /* 6. FAQ Accordion + Expand / Collapse All */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  const expandAllBtn = document.getElementById('faq-expand-all');

  const setFaqItem = (item, open) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  };

  const syncExpandAllButton = () => {
    if (!expandAllBtn) return;
    const allOpen = faqItems.every((item) => item.classList.contains('is-open'));
    expandAllBtn.textContent = allOpen ? 'Collapse all' : 'Expand all';
    expandAllBtn.setAttribute('aria-expanded', String(allOpen));
  };

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const nextOpen = !item.classList.contains('is-open');
      setFaqItem(item, nextOpen);
      syncExpandAllButton();
    });
  });

  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      const allOpen = faqItems.every((item) => item.classList.contains('is-open'));
      faqItems.forEach((item) => setFaqItem(item, !allOpen));
      syncExpandAllButton();
    });
  }

  /* 7. Staggered Scroll-Reveal for Boxes & Royal Table Rows */
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  const rowNodes = Array.from(document.querySelectorAll('[data-reveal-row]'));

  // Assign stagger delays within sibling grids/tables
  document
    .querySelectorAll('.hero-stats, .pillar-stack, .bento-grid-4, .steps-grid, .login-grid, .markets-grid, .support-list, .faq-list')
    .forEach((group) => {
      const items = group.querySelectorAll('[data-reveal]');
      items.forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${Math.min(index * 75, 300)}ms`);
      });
    });

  document.querySelectorAll('.royal-table tbody').forEach((tbody) => {
    tbody.querySelectorAll('[data-reveal-row]').forEach((row, index) => {
      row.style.setProperty('--row-delay', `${index * 85}ms`);
    });
  });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-revealed'));
    rowNodes.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    revealNodes.forEach((el) => observer.observe(el));
    rowNodes.forEach((el) => observer.observe(el));
  }

  /* 8. Scroll-Aware Back-to-Top & Floating Contact Dock */
  const backToTopBtn = document.getElementById('back-to-top');
  const floatingDock = document.getElementById('floating-dock');

  const updateFloatingVisibility = () => {
    const show = window.scrollY > 360;
    if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', show);
    if (floatingDock) floatingDock.classList.toggle('is-visible', show);
  };

  window.addEventListener('scroll', updateFloatingVisibility, { passive: true });
  updateFloatingVisibility();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
