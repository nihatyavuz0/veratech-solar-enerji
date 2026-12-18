/* ==========================================================================
   VERATECH SOLAR ENERJİ — DAYLIGHT INTERACTIVE ENGINE
   Strict CSP Safe: Pure DOM APIs (createElement / textContent / classList)
   60 FPS GPU CSS Choreography
   ========================================================================== */

import {
  PARTNER_BRANDS,
  HERO_SCENES,
  MARKET_CATEGORIES,
  SERVICES_CATALOG,
  PROJECTS_GALLERY,
  PROMO_REELS,
  BATTERY_COMPARE_TABS,
  FAQ_ITEMS,
  BLOG_ARTICLES
} from './data.js?v=23';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function createActionButton({ variant, label, arrow = '→', tag = 'button', href = '', external = false }) {
  const el = createEl(tag, `vt-btn ${variant}`);
  if (tag === 'button') {
    el.type = 'button';
  } else if (tag === 'a') {
    el.href = href;
    if (external) {
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
  }
  el.append(
    createEl('span', 'vt-btn-label', label),
    createEl('span', 'vt-btn-arrow', arrow)
  );
  return el;
}

function formatTR(num, decimals = 0) {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(num);
}

/* ---------- 1. Clean Daylight Opening Veil ---------- */
function initCurtain() {
  const curtain = document.getElementById('vt-curtain');
  if (!curtain) return;
  if (REDUCED_MOTION) {
    curtain.classList.add('is-hidden');
    return;
  }
  window.setTimeout(() => {
    curtain.classList.add('is-hidden');
  }, 540);
}

/* ---------- 2. Sticky Glass Header, Scroll Progress, Scroll Spy, Back-to-Top ---------- */
function initScrollChrome() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  let ticking = false;

  function update() {
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progress) progress.value = Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100)));
    if (header) header.classList.toggle('is-scrolled', y > 36);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 520);

    // Subtle scroll-spy active link highlight
    const probe = y + 160;
    let activeEntry = null;
    for (const entry of sections) {
      if (entry.el.offsetTop <= probe) {
        activeEntry = entry;
      }
    }
    sections.forEach(({ link }) => {
      link.classList.toggle('is-active', activeEntry?.link === link);
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    });
  }
}

/* ---------- 3. Mobile Drawer (Cross-Device Bulletproof) ---------- */
function initMobileDrawer() {
  const openBtn = document.getElementById('menu-open-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!openBtn || !closeBtn || !drawer || !backdrop) return;

  let closeTimer = null;

  function setOpen(open) {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    if (open) {
      drawer.hidden = false;
      backdrop.hidden = false;
      drawer.removeAttribute('hidden');
      backdrop.removeAttribute('hidden');
      void drawer.offsetWidth;
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      try {
        closeBtn.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors on touch devices
      }
    } else {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
      closeTimer = window.setTimeout(() => {
        if (!drawer.classList.contains('is-open')) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
      }, REDUCED_MOTION ? 0 : 340);
    }
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.closest('#menu-open-btn')) {
      e.preventDefault();
      const willOpen = !drawer.classList.contains('is-open');
      setOpen(willOpen);
      return;
    }

    if (target.closest('#menu-close-btn') || target.closest('#drawer-backdrop')) {
      e.preventDefault();
      setOpen(false);
      try {
        openBtn.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
      return;
    }

    const drawerLink = target.closest('#mobile-drawer a');
    if (drawerLink) {
      const href = drawerLink.getAttribute('href') || '';
      setOpen(false);
      if (href.startsWith('#') && href.length > 1) {
        const dest = document.getElementById(href.slice(1));
        if (dest) {
          e.preventDefault();
          window.setTimeout(() => {
            dest.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
          }, 60);
        }
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      try {
        openBtn.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1040 && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  }, { passive: true });
}

/* ---------- 4. Accessible Rounded Modal (Cross-Device Bulletproof) ---------- */
const modalCtrl = (() => {
  let lastTrigger = null;
  let bound = false;

  function getEls() {
    return {
      modal: document.getElementById('vt-modal'),
      closeBtn: document.getElementById('vt-modal-close'),
      catEl: document.getElementById('vt-modal-category'),
      titleEl: document.getElementById('vt-modal-title'),
      bodyEl: document.getElementById('vt-modal-body')
    };
  }

  function close() {
    const { modal, bodyEl } = getEls();
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    document.documentElement.classList.remove('no-scroll');
    if (bodyEl) {
      try {
        bodyEl.replaceChildren();
      } catch {
        bodyEl.textContent = '';
      }
    }
    const triggerToRestore = lastTrigger;
    lastTrigger = null;
    if (triggerToRestore && typeof triggerToRestore.focus === 'function') {
      try {
        triggerToRestore.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }
  }

  function open({ category, title, contentNodes, trigger }) {
    const { modal, closeBtn, catEl, titleEl, bodyEl } = getEls();
    if (!modal || !catEl || !titleEl || !bodyEl) return;
    init();
    lastTrigger = trigger || document.activeElement;
    catEl.textContent = category;
    titleEl.textContent = title;
    bodyEl.replaceChildren(...contentNodes);
    bodyEl.scrollTop = 0;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (closeBtn) {
      try {
        closeBtn.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
      }
    }
  }

  function init() {
    if (bound) return;
    bound = true;

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const { modal } = getEls();
      if (!modal || !modal.classList.contains('is-open')) return;

      if (
        target.closest('#vt-modal-close') ||
        target.closest('[data-modal-close]') ||
        target.closest('#vt-modal-backdrop') ||
        target === modal
      ) {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const { modal } = getEls();
        if (modal && modal.classList.contains('is-open')) {
          e.preventDefault();
          close();
        }
      }
    });
  }

  return { init, open, close };
})();

function prefillQuoteAndScroll(serviceCode, noteText) {
  const serviceSelect = document.getElementById('f-service');
  const messageInput = document.getElementById('f-message');
  const contactSection = document.getElementById('iletisim');

  if (serviceSelect && serviceCode) {
    const valid = Array.from(serviceSelect.options).some((opt) => opt.value === serviceCode);
    if (valid) serviceSelect.value = serviceCode;
  }
  if (messageInput && noteText) {
    messageInput.value = noteText;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  }
  const nameInput = document.getElementById('f-fullName');
  if (nameInput) window.setTimeout(() => nameInput.focus(), 460);
}

/* ---------- 5. Full-Bleed Cinematic Hero with Progressive Slide Tabs ---------- */
function initHeroChoreography() {
  const tabsWrap = document.getElementById('hero-tabs');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const bgLayers = Array.from(document.querySelectorAll('[data-hero-bg]'));
  const copyWrap = document.querySelector('.hero-copy');
  const t1El = document.getElementById('hero-t1');
  const taEl = document.getElementById('hero-ta');
  const t2El = document.getElementById('hero-t2');
  const leadEl = document.getElementById('hero-lead');
  const hero = document.getElementById('hero');

  if (bgLayers.length === 0) return;

  const SLIDE_INTERVAL_MS = 3000;
  let activeIndex = 0;
  let autoTimer = null;
  let paused = false;
  let touchStartX = 0;

  const tabBtns = HERO_SCENES.map((scene, idx) => {
    const btn = createEl('button', idx === 0 ? 'hero-tab-btn is-active' : 'hero-tab-btn');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.setAttribute('aria-label', `${scene.shortLabel} slaytına geç`);

    const label = createEl('span', 'hero-tab-label', scene.shortLabel);
    const track = createEl('span', 'hero-tab-track');
    track.setAttribute('aria-hidden', 'true');
    track.appendChild(createEl('span', 'hero-tab-fill'));

    btn.append(label, track);
    btn.addEventListener('click', () => {
      selectScene(idx, true);
      restartTimer();
    });
    return btn;
  });

  if (tabsWrap) tabsWrap.replaceChildren(...tabBtns);

  function selectScene(index, forceRestart = false) {
    const next = (index + HERO_SCENES.length) % HERO_SCENES.length;
    if (next === activeIndex && !forceRestart) return;
    activeIndex = next;
    const scene = HERO_SCENES[activeIndex];

    bgLayers.forEach((layer, idx) => layer.classList.toggle('is-active', idx === activeIndex));
    tabBtns.forEach((btn, idx) => {
      const isAct = idx === activeIndex;
      btn.classList.remove('is-active');
      if (isAct) {
        void btn.getBoundingClientRect();
        btn.classList.add('is-active');
      }
      btn.setAttribute('aria-selected', String(isAct));
    });

    if (t1El) t1El.textContent = `${scene.titleLine1} `;
    if (taEl) taEl.textContent = `${scene.titleAccent} `;
    if (t2El) t2El.textContent = scene.titleLine2;
    if (leadEl) leadEl.textContent = scene.lead;

    if (copyWrap && !REDUCED_MOTION) {
      copyWrap.classList.remove('is-entering');
      void copyWrap.getBoundingClientRect();
      copyWrap.classList.add('is-entering');
    }
  }

  function restartTimer() {
    if (autoTimer) window.clearInterval(autoTimer);
    if (REDUCED_MOTION) return;
    autoTimer = window.setInterval(() => {
      if (!paused) selectScene(activeIndex + 1);
    }, SLIDE_INTERVAL_MS);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      selectScene(activeIndex - 1, true);
      restartTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      selectScene(activeIndex + 1, true);
      restartTimer();
    });
  }

  if (hero) {
    hero.addEventListener('mouseenter', () => {
      paused = true;
      hero.classList.add('is-paused');
    });
    hero.addEventListener('mouseleave', () => {
      paused = false;
      hero.classList.remove('is-paused');
    });
    hero.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        selectScene(activeIndex + 1, true);
        restartTimer();
      } else if (e.key === 'ArrowLeft') {
        selectScene(activeIndex - 1, true);
        restartTimer();
      }
    });
    hero.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 48) {
        selectScene(dx < 0 ? activeIndex + 1 : activeIndex - 1, true);
        restartTimer();
      }
    }, { passive: true });
  }

  restartTimer();
}

/* ---------- 6. CLEAN 16-CATEGORY SHOWROOM & SILKY SUBCATEGORY DRAWER (#kategoriler) ---------- */
function initCategoryShowcase() {
  const grid = document.getElementById('market-categories-grid');
  const filtersWrap = document.getElementById('cat-group-filters');
  if (!grid || !MARKET_CATEGORIES.length) return;

  let activeGroup = 'all';
  let expandedIdx = null;
  let closeTimer = null;

  function replayClass(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.getBoundingClientRect();
    el.classList.add(className);
  }

  function getGridColumnCount() {
    const cols = window.getComputedStyle(grid).gridTemplateColumns;
    if (!cols) return 1;
    const count = cols.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, count);
  }

  const drawer = createEl('div', 'cat-sub-drawer');
  drawer.id = 'cat-sub-drawer';
  drawer.setAttribute('role', 'region');
  drawer.setAttribute('aria-live', 'polite');
  drawer.hidden = true;

  const drawerClip = createEl('div', 'cat-sub-drawer-clip');
  const drawerPanel = createEl('div', 'cat-sub-panel');
  drawerClip.appendChild(drawerPanel);
  drawer.appendChild(drawerClip);

  const cardEls = MARKET_CATEGORIES.map((cat, idx) => {
    const hasSubs = Array.isArray(cat.subcategories) && cat.subcategories.length > 0;
    const card = hasSubs
      ? createEl('button', 'market-cat-card')
      : createEl('a', 'market-cat-card is-direct-link');

    if (hasSubs) {
      card.type = 'button';
      card.setAttribute('aria-expanded', 'false');
      card.setAttribute('aria-controls', 'cat-sub-drawer');
    } else {
      card.href = cat.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }

    card.dataset.group = cat.group;
    card.dataset.catIndex = String(idx);

    const media = createEl('div', 'market-cat-media');
    const img = createEl('img');
    img.src = cat.image;
    img.alt = cat.title;
    img.width = 560;
    img.height = 560;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);

    const foot = createEl('div', 'market-cat-foot');
    const footLabel = createEl(
      'span',
      'market-cat-foot-label',
      hasSubs ? `${cat.subcategories.length} alt kategori` : 'Mağazada gör'
    );
    const footIcon = createEl('span', 'market-cat-action-icon', hasSubs ? '↓' : '↗');
    footIcon.setAttribute('aria-hidden', 'true');
    foot.append(footLabel, footIcon);

    card.append(
      media,
      createEl('h3', 'market-cat-title', cat.title),
      foot
    );

    if (hasSubs) {
      card.addEventListener('click', () => {
        if (expandedIdx === idx) {
          closeDrawer(true);
        } else {
          openDrawerFor(idx);
        }
      });
    }

    return card;
  });

  grid.replaceChildren(...cardEls);

  function getVisibleCards() {
    return cardEls.filter((el) => !el.classList.contains('is-filtered-out'));
  }

  function findRowAnchorForCard(card) {
    const visible = getVisibleCards();
    const pos = visible.indexOf(card);
    if (pos === -1) return null;
    const cols = getGridColumnCount();
    const rowEndIdx = Math.min(visible.length - 1, Math.floor(pos / cols) * cols + cols - 1);
    return visible[rowEndIdx] || card;
  }

  function setCardExpandedVisual(idx, expanded) {
    const card = cardEls[idx];
    const cat = MARKET_CATEGORIES[idx];
    if (!card || !cat || card.classList.contains('is-direct-link')) return;
    card.classList.toggle('is-expanded', expanded);
    card.setAttribute('aria-expanded', String(expanded));
    const lbl = card.querySelector('.market-cat-foot-label');
    if (lbl) lbl.textContent = expanded ? 'Kapat' : `${cat.subcategories.length} alt kategori`;
  }

  function populateDrawer(cat) {
    drawer.setAttribute('aria-label', `${cat.title} alt kategorileri`);

    const head = createEl('div', 'cat-sub-head');
    const titleRow = createEl('div', 'cat-sub-title-row');
    titleRow.append(
      createEl('h3', 'cat-sub-heading', cat.title),
      createEl('span', 'cat-sub-kicker', `${cat.subcategories.length} Alt Kategori`)
    );

    const headActions = createEl('div', 'cat-sub-head-actions');
    const allLink = createActionButton({
      variant: 'vt-btn-brass vt-btn-sm',
      label: `Tüm ${cat.title}`,
      arrow: '↗',
      tag: 'a',
      href: cat.url,
      external: true
    });

    const closeBtn = createEl('button', 'cat-sub-close', '×');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', `${cat.title} alt kategori panelini kapat`);
    closeBtn.addEventListener('click', () => closeDrawer(true));

    headActions.append(allLink, closeBtn);
    head.append(titleRow, headActions);

    const subGrid = createEl('div', 'cat-sub-grid');
    const subNodes = cat.subcategories.map((sub) => {
      const a = createEl('a', 'subcat-card');
      a.href = sub.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const thumb = createEl('div', 'subcat-thumb');
      const img = createEl('img');
      img.src = sub.image || cat.image;
      img.alt = sub.name;
      img.width = 52;
      img.height = 52;
      img.loading = 'lazy';
      img.decoding = 'async';
      thumb.appendChild(img);

      const meta = createEl('div', 'subcat-meta');
      meta.append(
        createEl('span', 'subcat-name', sub.name),
        createEl('span', 'subcat-subcue', 'Mağazada incele')
      );

      const arrow = createEl('span', 'subcat-arrow', '↗');
      arrow.setAttribute('aria-hidden', 'true');

      a.append(thumb, meta, arrow);
      return a;
    });

    subGrid.replaceChildren(...subNodes);
    drawerPanel.replaceChildren(head, subGrid);
  }

  function closeDrawer(restoreFocus = false, immediate = false) {
    const prevIdx = expandedIdx;
    if (prevIdx !== null) {
      setCardExpandedVisual(prevIdx, false);
    }
    expandedIdx = null;
    drawer.classList.remove('is-open');

    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    if (immediate || REDUCED_MOTION) {
      drawer.hidden = true;
      if (drawer.parentNode) drawer.remove();
    } else {
      closeTimer = window.setTimeout(() => {
        if (expandedIdx === null) {
          drawer.hidden = true;
          if (drawer.parentNode) drawer.remove();
        }
      }, 400);
    }

    if (restoreFocus && prevIdx !== null && cardEls[prevIdx]) {
      cardEls[prevIdx].focus();
    }
  }

  function openDrawerFor(idx) {
    const cat = MARKET_CATEGORIES[idx];
    const card = cardEls[idx];
    if (!cat || !card || !cat.subcategories.length) return;

    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    const prevIdx = expandedIdx;
    const prevAnchor = drawer.previousElementSibling;
    const nextAnchor = findRowAnchorForCard(card);
    if (!nextAnchor) return;

    if (prevIdx !== null && prevIdx !== idx) {
      setCardExpandedVisual(prevIdx, false);
    }

    expandedIdx = idx;
    setCardExpandedVisual(idx, true);

    const sameRowAndOpen = !drawer.hidden && drawer.classList.contains('is-open') && prevAnchor === nextAnchor;

    populateDrawer(cat);

    if (sameRowAndOpen) {
      if (!REDUCED_MOTION) {
        replayClass(drawerPanel, 'is-switching');
      }
    } else {
      nextAnchor.after(drawer);
      drawer.hidden = false;
      drawer.classList.remove('is-open');
      void drawer.offsetHeight;
      drawer.classList.add('is-open');
    }

    window.setTimeout(() => {
      if (expandedIdx !== idx) return;
      const rect = drawer.getBoundingClientRect();
      if (rect.bottom > window.innerHeight - 24 || rect.top < 84) {
        drawer.scrollIntoView({
          behavior: REDUCED_MOTION ? 'auto' : 'smooth',
          block: 'nearest'
        });
      }
    }, REDUCED_MOTION ? 0 : 180);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && expandedIdx !== null) {
      closeDrawer(true);
    }
  });

  let resizeTick = null;
  window.addEventListener('resize', () => {
    if (expandedIdx === null || drawer.hidden) return;
    if (resizeTick) window.clearTimeout(resizeTick);
    resizeTick = window.setTimeout(() => {
      if (expandedIdx === null) return;
      const anchor = findRowAnchorForCard(cardEls[expandedIdx]);
      if (anchor && drawer.previousElementSibling !== anchor) {
        anchor.after(drawer);
      }
    }, 120);
  }, { passive: true });

  if (filtersWrap) {
    const filterBtns = Array.from(filtersWrap.querySelectorAll('[data-cat-group]'));
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGroup = btn.dataset.catGroup || 'all';
        filterBtns.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });

        if (expandedIdx !== null || drawer.parentNode) {
          closeDrawer(false, true);
        }

        cardEls.forEach((card) => {
          const match = activeGroup === 'all' || card.dataset.group === activeGroup;
          card.classList.toggle('is-filtered-out', !match);
          if (match && !REDUCED_MOTION) {
            replayClass(card, 'is-filter-enter');
          }
        });
      });
    });
  }
}

/* ---------- 7. Scroll Reveals, Stagger Grids & Tabular Counters ---------- */
function initObservers() {
  const reveals = document.querySelectorAll('.reveal, .stagger-grid');
  const counters = document.querySelectorAll('.counter');

  if (!('IntersectionObserver' in window) || REDUCED_MOTION) {
    reveals.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach((el) => revealObs.observe(el));

  const countObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number.parseInt(el.dataset.target || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const duration = 1100;

      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.max(1, Math.round(target * eased));
        el.textContent = `${prefix}${val}${suffix}`;
        if (p < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${target}${suffix}`;
        }
      }

      window.requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach((el) => countObs.observe(el));
}

/* ---------- 8. Partner Brands Strip ---------- */
function initPartnerMarquee() {
  const track = document.getElementById('partner-marquee-track');
  if (!track) return;
  const doubled = [...PARTNER_BRANDS, ...PARTNER_BRANDS];
  track.replaceChildren(...doubled.map((name) => createEl('span', 'partner-word', name)));
}

/* ---------- 9. 3D Hardware Solutions Bento Grid + Modal ---------- */
function openServiceModal(item, trigger) {
  const imgWrap = createEl('div', item.isProductCutout ? 'vt-modal-img-wrap is-product' : 'vt-modal-img-wrap');
  const img = createEl('img', 'vt-modal-img');
  img.src = item.image;
  img.alt = item.title;
  img.width = item.imageWidth;
  img.height = item.imageHeight;
  img.decoding = 'async';
  imgWrap.appendChild(img);

  const desc = createEl('p', 'hardware-summary', item.details);

  const specs = createEl('div', 'vt-modal-specs');
  item.specs.forEach((spec) => {
    const row = createEl('div', 'vt-spec-row');
    row.append(
      createEl('span', 'vt-spec-key', spec.label),
      createEl('span', 'vt-spec-val', spec.value)
    );
    specs.appendChild(row);
  });

  const brands = createEl('div', 'vt-modal-brands');
  item.brands.forEach((b) => brands.appendChild(createEl('span', 'vt-brand-tag', b)));

  const actions = createEl('div', 'vt-modal-actions');
  const quoteBtn = createActionButton({
    variant: 'vt-btn-primary',
    label: 'Bu Çözüm İçin Teklif Al',
    arrow: '→'
  });
  quoteBtn.addEventListener('click', () => {
    modalCtrl.close();
    prefillQuoteAndScroll(item.serviceCode, `${item.title} için mühendislik keşfi ve fiyat teklifi talep ediyorum.`);
  });

  const waBtn = createActionButton({
    variant: 'vt-btn-ghost-light',
    label: 'WhatsApp ile Danış',
    arrow: '↗',
    tag: 'a',
    href: 'https://wa.me/905426114725',
    external: true
  });

  actions.append(quoteBtn, waBtn);

  modalCtrl.open({
    category: item.categoryLabel,
    title: item.title,
    contentNodes: [imgWrap, desc, specs, brands, actions],
    trigger
  });
}

function initHardwareGrid() {
  const grid = document.getElementById('hardware-grid');
  const filterWrap = document.getElementById('service-filters');
  if (!grid) return;

  const cells = SERVICES_CATALOG.map((item) => {
    const cell = createEl('article', 'hardware-cell');
    cell.dataset.category = item.category;

    const top = createEl('div', 'hardware-cell-top');
    top.appendChild(createEl('span', 'hardware-cat', item.categoryLabel));

    const stage = createEl('div', item.icon3dSecondary ? 'hardware-3d-stage is-duo' : 'hardware-3d-stage');
    const primaryClass = item.icon3dSecondary
      ? 'hardware-3d-img hardware-3d-img-duo'
      : (item.icon3dWide ? 'hardware-3d-img is-wide' : 'hardware-3d-img');
    const img3d = createEl('img', primaryClass);
    img3d.src = item.icon3d;
    img3d.alt = item.title;
    img3d.width = item.icon3dWide ? 200 : 120;
    img3d.height = 110;
    img3d.loading = 'lazy';
    img3d.decoding = 'async';
    stage.appendChild(img3d);

    if (item.icon3dSecondary) {
      const imgSecond = createEl('img', 'hardware-3d-img hardware-3d-img-duo');
      imgSecond.src = item.icon3dSecondary;
      imgSecond.alt = item.icon3dSecondaryAlt || item.title;
      imgSecond.width = 128;
      imgSecond.height = 96;
      imgSecond.loading = 'lazy';
      imgSecond.decoding = 'async';
      stage.appendChild(imgSecond);
    }

    const detailBtn = createEl('button', 'vt-link-arrow');
    detailBtn.type = 'button';
    detailBtn.append(
      createEl('span', '', 'Teknik Detaylar'),
      createEl('span', 'vt-link-arrow-icon', '→')
    );
    detailBtn.addEventListener('click', () => openServiceModal(item, detailBtn));

    cell.append(
      top,
      stage,
      createEl('h3', 'hardware-title', item.title),
      createEl('p', 'hardware-summary', item.summary),
      createEl('div', 'hardware-spec-line', item.specShort),
      detailBtn
    );

    return cell;
  });

  grid.replaceChildren(...cells);

  if (filterWrap) {
    const tabs = Array.from(filterWrap.querySelectorAll('.pill-tab-btn'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const selected = tab.dataset.filter || 'all';
        tabs.forEach((t) => {
          const act = t === tab;
          t.classList.toggle('is-active', act);
          t.setAttribute('aria-selected', String(act));
        });
        cells.forEach((cell) => {
          cell.classList.toggle('is-filtered-out', selected !== 'all' && cell.dataset.category !== selected);
        });
      });
    });
  }
}

/* ---------- 10. Interactive Solar Configurator ---------- */
function initCalculator() {
  const appWrap = document.getElementById('calc-app-buttons');
  const rangeEl = document.getElementById('calc-demand-range');
  const sliderLabel = document.getElementById('calc-slider-label');
  const sliderDisplay = document.getElementById('calc-slider-display');
  const markMin = document.getElementById('calc-range-min');
  const markMid = document.getElementById('calc-range-mid');
  const markMax = document.getElementById('calc-range-max');
  const regionEl = document.getElementById('calc-region');
  const storageEl = document.getElementById('calc-storage');

  const outProfile = document.getElementById('calc-out-profile');
  const outKwp = document.getElementById('calc-out-kwp');
  const outPanels = document.getElementById('calc-out-panels');
  const outStorage = document.getElementById('calc-out-storage');
  const outKwh = document.getElementById('calc-out-kwh');
  const outSavings = document.getElementById('calc-out-savings');
  const outRoi = document.getElementById('calc-out-roi');
  const meterIndep = document.getElementById('calc-meter-indep');
  const meterIndepTxt = document.getElementById('calc-meter-indep-text');
  const applyBtn = document.getElementById('calc-apply-quote');

  if (!appWrap || !rangeEl || !regionEl || !storageEl) return;

  const REGION_SUN = {
    marmara: 4.5,
    ege: 5.1,
    akdeniz: 5.4,
    icanadolu: 4.9,
    karadeniz: 4.1,
    guneydogu: 5.5
  };

  const APP_CONFIG = {
    villa: {
      label: 'Villa / Konut Hibrit Paketi',
      serviceCode: 'villa-ges',
      sliderTitle: 'Aylık Elektrik Faturanız',
      min: 1500, max: 45000, step: 500, defaultVal: 6500,
      unit: '₺ / Ay', marks: ['1.500 ₺', '22.500 ₺', '45.000 ₺+'],
      tariff: 4.95
    },
    bagevi: {
      label: 'Bağ Evi & Tiny House Off-Grid Paketi',
      serviceCode: 'bag-evi-offgrid',
      sliderTitle: 'Günlük Enerji İhtiyacınız',
      min: 3, max: 30, step: 1, defaultVal: 10,
      unit: 'kWh / Gün', marks: ['3 kWh', '15 kWh', '30 kWh'],
      tariff: 6.2
    },
    karavan: {
      label: 'Karavan & Marin LiFePO4 Güç Paketi',
      serviceCode: 'karavan-marin',
      sliderTitle: 'Günlük Mobil Enerji Tüketimi',
      min: 1.5, max: 12, step: 0.5, defaultVal: 4,
      unit: 'kWh / Gün', marks: ['1,5 kWh', '6 kWh', '12 kWh'],
      tariff: 7.5
    },
    sulama: {
      label: 'Tarımsal Solar Sulama Pompa Sistemi',
      serviceCode: 'tarimsal-sulama',
      sliderTitle: 'Dalgıç / Santrifüj Pompa Gücü',
      min: 2, max: 75, step: 1, defaultVal: 15,
      unit: 'HP Pompa', marks: ['2 HP', '35 HP', '75 HP+'],
      tariff: 5.8
    },
    ticari: {
      label: 'Ticari İşletme & Fabrika Çatı GES',
      serviceCode: 'ticari-fabrika',
      sliderTitle: 'Aylık İşletme Elektrik Faturası',
      min: 15000, max: 350000, step: 5000, defaultVal: 65000,
      unit: '₺ / Ay', marks: ['15.000 ₺', '180.000 ₺', '350.000 ₺+'],
      tariff: 5.3
    },
    ev: {
      label: 'Çatı GES + Akıllı EV Araç Şarj Paketi',
      serviceCode: 'ev-sarj',
      sliderTitle: 'Aylık Ev + Araç Şarj Faturası',
      min: 3000, max: 35000, step: 500, defaultVal: 9500,
      unit: '₺ / Ay', marks: ['3.000 ₺', '18.000 ₺', '35.000 ₺+'],
      tariff: 5.1
    }
  };

  let activeApp = 'villa';
  let latestSummary = '';

  function syncSlider(key) {
    const cfg = APP_CONFIG[key];
    rangeEl.min = String(cfg.min);
    rangeEl.max = String(cfg.max);
    rangeEl.step = String(cfg.step);
    rangeEl.value = String(cfg.defaultVal);
    if (sliderLabel) sliderLabel.textContent = cfg.sliderTitle;
    if (markMin) markMin.textContent = cfg.marks[0];
    if (markMid) markMid.textContent = cfg.marks[1];
    if (markMax) markMax.textContent = cfg.marks[2];
  }

  function calculate() {
    const cfg = APP_CONFIG[activeApp];
    const demand = Number.parseFloat(rangeEl.value);
    const sunHours = REGION_SUN[regionEl.value] || 4.5;
    const storageMode = storageEl.value;
    const pr = 0.81;

    if (sliderDisplay) {
      sliderDisplay.textContent = `${formatTR(demand, activeApp === 'karavan' ? 1 : 0)} ${cfg.unit}`;
    }

    let kwp = 0;
    let panels = 0;
    let annualKwh = 0;
    let storageText = '';
    let annualSavings = 0;
    let payback = 4.0;
    let indepPct = 88;

    if (activeApp === 'sulama') {
      const pumpKw = demand * 0.746;
      kwp = Math.max(1.74, pumpKw * 1.45);
      panels = Math.max(3, Math.ceil((kwp * 1000) / 580));
      kwp = (panels * 580) / 1000;
      annualKwh = Math.round(kwp * sunHours * 230 * pr);
      storageText = `${Math.ceil(pumpKw * 1.15)} kW MPPT Sürücü`;
      annualSavings = Math.round(annualKwh * 7.8);
      payback = 2.1;
      indepPct = 95;
    } else if (activeApp === 'bagevi' || activeApp === 'karavan') {
      kwp = Math.max(0.58, (demand / (sunHours * pr)) * 1.15);
      const watt = activeApp === 'karavan' ? 450 : 580;
      panels = Math.max(2, Math.ceil((kwp * 1000) / watt));
      kwp = (panels * watt) / 1000;
      const windBoost = storageMode === 'wind-hybrid' ? 1.18 : 1.0;
      annualKwh = Math.round(kwp * sunHours * 340 * pr * windBoost);
      const batt = Math.max(2.5, Math.ceil((demand * 1.45) / 2.5) * 2.5);
      storageText = storageMode === 'wind-hybrid'
        ? `${formatTR(batt, 1)} kWh LiFePO4 + Rüzgar`
        : `${formatTR(batt, 1)} kWh LiFePO4 BMS`;
      annualSavings = Math.round(annualKwh * cfg.tariff);
      payback = activeApp === 'karavan' ? 3.2 : 3.6;
      indepPct = storageMode === 'wind-hybrid' ? 99 : 94;
    } else {
      const dailyKwh = (demand / cfg.tariff) / 30;
      kwp = Math.max(2.9, dailyKwh / (sunHours * pr));
      panels = Math.max(5, Math.ceil((kwp * 1000) / 580));
      kwp = (panels * 580) / 1000;
      const windBoost = storageMode === 'wind-hybrid' ? 1.12 : 1.0;
      annualKwh = Math.round(kwp * sunHours * 355 * pr * windBoost);

      if (storageMode === 'ongrid') {
        storageText = `${Math.ceil(kwp)} kW On-Grid İnverter`;
        indepPct = 68;
        payback = activeApp === 'ticari' ? 3.3 : 3.8;
      } else {
        const batt = Math.max(5.1, Math.round((dailyKwh * 0.6) / 5) * 5.12);
        storageText = storageMode === 'wind-hybrid'
          ? `${formatTR(batt, 1)} kWh LiFePO4 + Rüzgar`
          : `${formatTR(batt, 1)} kWh LiFePO4`;
        indepPct = storageMode === 'wind-hybrid' ? 95 : 88;
        payback = activeApp === 'ticari' ? 4.1 : 4.4;
      }
      annualSavings = Math.round(Math.min(demand * 12 * 0.92, annualKwh * cfg.tariff));
    }

    const co2 = annualKwh * 0.00044;
    if (outProfile) outProfile.textContent = cfg.label;
    if (outKwp) outKwp.textContent = `${formatTR(kwp, 1)} kWp`;
    if (outPanels) outPanels.textContent = activeApp === 'karavan' ? `${panels} Adet (450W)` : `${panels} Adet (580W)`;
    if (outStorage) outStorage.textContent = storageText;
    if (outKwh) outKwh.textContent = `${formatTR(annualKwh)} kWh`;
    if (outSavings) outSavings.textContent = `${formatTR(annualSavings)} ₺ / Yıl`;
    if (outRoi) outRoi.textContent = `~${formatTR(payback, 1)} Yıl • ${formatTR(co2, 1)} t`;
    if (meterIndep) meterIndep.value = indepPct;
    if (meterIndepTxt) meterIndepTxt.textContent = `%${indepPct}`;

    latestSummary = `Sistem Hesaplayıcı — ${cfg.label} | ${formatTR(kwp, 1)} kWp (${panels} panel) | ${storageText} | Yıllık Üretim: ${formatTR(annualKwh)} kWh. Ücretsiz keşif ve teklif talep ediyorum.`;
  }

  const appBtns = Array.from(appWrap.querySelectorAll('.wb-app-btn'));
  appBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.app;
      if (!key || !APP_CONFIG[key]) return;
      activeApp = key;
      appBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-checked', String(act));
      });
      syncSlider(activeApp);
      calculate();
    });
  });

  rangeEl.addEventListener('input', calculate);
  regionEl.addEventListener('change', calculate);
  storageEl.addEventListener('change', calculate);

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      prefillQuoteAndScroll(APP_CONFIG[activeApp].serviceCode, latestSummary);
    });
  }

  syncSlider(activeApp);
  calculate();
}

/* ---------- 11. LiFePO4 vs Jel Engineering Matrix ---------- */
function initBatteryCompare() {
  const tabsWrap = document.getElementById('compare-tabs');
  const headline = document.getElementById('compare-headline');
  const summary = document.getElementById('compare-summary');
  const lithMetric = document.getElementById('compare-lithium-metric');
  const lithBar = document.getElementById('compare-lithium-bar');
  const gelMetric = document.getElementById('compare-gel-metric');
  const gelBar = document.getElementById('compare-gel-bar');

  if (!tabsWrap) return;

  function render(idx) {
    const item = BATTERY_COMPARE_TABS[idx] || BATTERY_COMPARE_TABS[0];
    if (headline) headline.textContent = item.headline;
    if (summary) summary.textContent = item.summary;
    if (lithMetric) lithMetric.textContent = item.lithiumMetric;
    if (lithBar) lithBar.value = item.lithiumScore;
    if (gelMetric) gelMetric.textContent = item.gelMetric;
    if (gelBar) gelBar.value = item.gelScore;
  }

  const tabs = BATTERY_COMPARE_TABS.map((item, idx) => {
    const btn = createEl('button', idx === 0 ? 'pill-tab-btn is-active' : 'pill-tab-btn', item.label);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.addEventListener('click', () => {
      tabs.forEach((t, tIdx) => {
        const act = tIdx === idx;
        t.classList.toggle('is-active', act);
        t.setAttribute('aria-selected', String(act));
      });
      render(idx);
    });
    return btn;
  });

  tabsWrap.replaceChildren(...tabs);
  render(0);
}

/* ---------- 12. Real Field Installations & Reels Video Showcase ---------- */
function openProjectModal(project, trigger) {
  const mediaNodes = [];

  if (project.youtubeId) {
    const stage = createEl('div', 'vt-modal-video-stage');
    const iframe = document.createElement('iframe');
    iframe.className = 'vt-modal-iframe';
    iframe.src = `https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`;
    iframe.title = `${project.title} — VeraTech Solar Enerji Montaj Videosu`;
    iframe.loading = 'lazy';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    stage.appendChild(iframe);
    mediaNodes.push(stage);
  } else {
    const reelLink = createEl('a', 'vt-modal-reel-stage');
    reelLink.href = project.reelUrl;
    reelLink.target = '_blank';
    reelLink.rel = 'noopener noreferrer';
    reelLink.setAttribute('aria-label', `${project.title} videosunu ${project.platform} üzerinde izle`);

    const img = createEl('img', project.coverPos ? `vt-modal-reel-img ${project.coverPos}` : 'vt-modal-reel-img');
    img.src = project.image;
    img.alt = project.title;
    img.width = project.imageWidth;
    img.height = project.imageHeight;
    img.decoding = 'async';

    const overlay = createEl('div', 'vt-modal-reel-overlay');
    const playPill = createEl('span', 'vt-modal-reel-pill');
    playPill.append(
      createEl('span', '', '▶'),
      createEl('span', '', `${project.platform} Videosunu İzle ↗`)
    );
    overlay.appendChild(playPill);
    reelLink.append(img, overlay);
    mediaNodes.push(reelLink);
  }

  const summary = createEl('p', 'hardware-summary', project.summary);

  const specs = createEl('div', 'vt-modal-specs');
  [
    ['Konum', project.city],
    ['Kurulu Güç / Sistem', project.capacity],
    ['Kullanılan Ekipman', project.equipment],
    ['Video Kaynağı', project.platform]
  ].forEach(([k, v]) => {
    const row = createEl('div', 'vt-spec-row');
    row.append(createEl('span', 'vt-spec-key', k), createEl('span', 'vt-spec-val', v));
    specs.appendChild(row);
  });

  const tags = createEl('div', 'vt-modal-brands');
  project.highlights.forEach((h) => tags.appendChild(createEl('span', 'vt-brand-tag', h)));

  const actions = createEl('div', 'vt-modal-actions');
  const cta = createActionButton({
    variant: 'vt-btn-primary',
    label: 'Benzer Kurulum İçin Teklif Al',
    arrow: '→'
  });
  cta.addEventListener('click', () => {
    modalCtrl.close();
    prefillQuoteAndScroll(project.serviceCode || 'villa-ges', `${project.title} (${project.capacity}) projesine benzer bir kurulum için ücretsiz keşif talep ediyorum.`);
  });

  const primarySocial = createActionButton({
    variant: 'vt-btn-brass',
    label: `${project.platform}’de Aç`,
    arrow: '↗',
    tag: 'a',
    href: project.reelUrl,
    external: true
  });

  actions.append(cta, primarySocial);

  if (project.secondaryReelUrl && project.secondaryPlatform) {
    actions.appendChild(
      createActionButton({
        variant: 'vt-btn-ghost-light',
        label: project.secondaryPlatform,
        arrow: '↗',
        tag: 'a',
        href: project.secondaryReelUrl,
        external: true
      })
    );
  }

  modalCtrl.open({
    category: `${project.city} • ${project.categoryLabel}`,
    title: project.title,
    contentNodes: [...mediaNodes, summary, specs, tags, actions],
    trigger
  });
}

function openPromoReelModal(reel, trigger) {
  const mediaNodes = [];

  if (reel.youtubeId) {
    const stage = createEl('div', 'vt-modal-video-stage');
    const iframe = document.createElement('iframe');
    iframe.className = 'vt-modal-iframe';
    iframe.src = `https://www.youtube-nocookie.com/embed/${reel.youtubeId}?rel=0`;
    iframe.title = `${reel.title} — VeraTech Solar Enerji Tanıtım Videosu`;
    iframe.loading = 'lazy';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    stage.appendChild(iframe);
    mediaNodes.push(stage);
  } else {
    const reelLink = createEl('a', 'vt-modal-reel-stage');
    reelLink.href = reel.reelUrl;
    reelLink.target = '_blank';
    reelLink.rel = 'noopener noreferrer';
    reelLink.setAttribute('aria-label', `${reel.title} videosunu Instagram Reel üzerinde izle`);

    const img = createEl('img', reel.coverPos ? `vt-modal-reel-img ${reel.coverPos}` : 'vt-modal-reel-img');
    img.src = reel.image;
    img.alt = reel.title;
    img.width = reel.imageWidth;
    img.height = reel.imageHeight;
    img.decoding = 'async';

    const overlay = createEl('div', 'vt-modal-reel-overlay');
    const playPill = createEl('span', 'vt-modal-reel-pill');
    playPill.append(
      createEl('span', '', '▶'),
      createEl('span', '', 'Instagram Reel Videosunu İzle ↗')
    );
    overlay.appendChild(playPill);
    reelLink.append(img, overlay);
    mediaNodes.push(reelLink);
  }

  const summary = createEl('p', 'hardware-summary', reel.summary);

  const tags = createEl('div', 'vt-modal-brands');
  reel.highlights.forEach((h) => tags.appendChild(createEl('span', 'vt-brand-tag', h)));

  const actions = createEl('div', 'vt-modal-actions');
  const cta = createActionButton({
    variant: 'vt-btn-primary',
    label: 'Ücretsiz Keşif & Teklif Al',
    arrow: '→'
  });
  cta.addEventListener('click', () => {
    modalCtrl.close();
    prefillQuoteAndScroll(reel.serviceCode || 'villa-ges', `${reel.title} hakkında ücretsiz keşif ve sistem teklifi talep ediyorum.`);
  });

  const igLink = createActionButton({
    variant: 'vt-btn-brass',
    label: 'Instagram Reel’de İzle',
    arrow: '↗',
    tag: 'a',
    href: reel.reelUrl,
    external: true
  });

  actions.append(cta, igLink);

  modalCtrl.open({
    category: `Tanıtım Videosu • ${reel.tag}`,
    title: reel.title,
    contentNodes: [...mediaNodes, summary, tags, actions],
    trigger
  });
}

function initProjectsGallery() {
  const grid = document.getElementById('projects-grid');
  const filterWrap = document.getElementById('project-filters');
  const moreWrap = document.getElementById('projects-more-wrap');
  const toggleBtn = document.getElementById('projects-toggle-more');
  const toggleLabel = document.getElementById('projects-toggle-label');
  const toggleArrow = document.getElementById('projects-toggle-arrow');
  const prevBtn = document.getElementById('projects-prev');
  const nextBtn = document.getElementById('projects-next');
  if (!grid) return;

  const INITIAL_VISIBLE = 8;
  let activeFilter = 'all';
  let showAll = false;

  const items = PROJECTS_GALLERY.map((project, idx) => {
    const card = createEl('article', 'project-item');
    card.dataset.category = project.category;
    card.dataset.index = String(idx);

    const photoBtn = createEl('button', 'project-photo-btn');
    photoBtn.type = 'button';
    photoBtn.setAttribute('aria-label', `${project.title} montaj videosunu ve detayını aç`);

    const img = createEl('img', project.coverPos ? `project-photo ${project.coverPos}` : 'project-photo');
    img.src = project.image;
    img.alt = project.title;
    img.width = project.imageWidth;
    img.height = project.imageHeight;
    img.loading = 'lazy';
    img.decoding = 'async';

    const playCircle = createEl('span', 'project-play-btn', '▶');
    playCircle.setAttribute('aria-hidden', 'true');
    const badge = createEl('span', 'project-photo-badge', `${project.city} • ${project.capacity}`);

    photoBtn.append(img, playCircle, badge);
    photoBtn.addEventListener('click', () => openProjectModal(project, photoBtn));

    const body = createEl('div', 'project-body');
    const footerLine = createEl('div', 'project-footer-line');

    const watchBtn = createEl('button', 'vt-link-arrow');
    watchBtn.type = 'button';
    watchBtn.append(
      createEl('span', '', project.youtubeId ? 'Videoyu İzle' : 'Detay & Reel'),
      createEl('span', 'vt-link-arrow-icon', '▶')
    );
    watchBtn.addEventListener('click', () => openProjectModal(project, watchBtn));

    const extLink = createEl('a', 'project-reel-link');
    extLink.href = project.reelUrl;
    extLink.target = '_blank';
    extLink.rel = 'noopener noreferrer';
    extLink.textContent = `${project.platformShort} ↗`;

    footerLine.append(watchBtn, extLink);

    body.append(
      createEl('h3', 'project-title', project.title),
      createEl('p', 'project-summary', project.summary),
      footerLine
    );

    card.append(photoBtn, body);
    return card;
  });

  grid.replaceChildren(...items);

  function syncVisibility() {
    const remaining = Math.max(0, items.length - INITIAL_VISIBLE);
    items.forEach((item, idx) => {
      const matchesFilter = activeFilter === 'all' || item.dataset.category === activeFilter;
      const collapsed = activeFilter === 'all' && !showAll && idx >= INITIAL_VISIBLE;
      item.classList.toggle('is-filtered-out', !matchesFilter);
      item.classList.toggle('is-collapsed-extra', matchesFilter && collapsed);
    });

    if (moreWrap && toggleBtn && toggleLabel && toggleArrow) {
      const shouldShowToggle = activeFilter === 'all' && remaining > 0;
      moreWrap.hidden = !shouldShowToggle;
      toggleBtn.setAttribute('aria-expanded', String(showAll));
      toggleLabel.textContent = showAll ? 'Daha Az Proje Göster' : `Tüm ${items.length} Projeyi Göster (+${remaining})`;
      toggleArrow.textContent = showAll ? '↑' : '↓';
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      showAll = !showAll;
      syncVisibility();
    });
  }

  function syncMobileArrows() {
    if (!prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth - 4);
    prevBtn.disabled = grid.scrollLeft <= 4;
    nextBtn.disabled = grid.scrollLeft >= maxScroll;
  }

  function scrollProjectsTrack(dir) {
    const step = Math.max(258, Math.round(grid.clientWidth * 0.78));
    grid.scrollBy({
      left: dir * step,
      behavior: REDUCED_MOTION ? 'auto' : 'smooth'
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollProjectsTrack(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollProjectsTrack(1));
  grid.addEventListener('scroll', syncMobileArrows, { passive: true });
  window.addEventListener('resize', syncMobileArrows, { passive: true });

  if (filterWrap) {
    const tabs = Array.from(filterWrap.querySelectorAll('.pill-tab-btn'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFilter = tab.dataset.projectFilter || 'all';
        tabs.forEach((t) => {
          const act = t === tab;
          t.classList.toggle('is-active', act);
          t.setAttribute('aria-selected', String(act));
        });
        syncVisibility();
        grid.scrollLeft = 0;
        syncMobileArrows();
      });
    });
  }

  syncVisibility();
  syncMobileArrows();
}

function initPromoReelsShowcase() {
  const track = document.getElementById('promo-reels-track');
  const prevBtn = document.getElementById('promo-prev');
  const nextBtn = document.getElementById('promo-next');
  if (!track || !PROMO_REELS.length) return;

  const cards = PROMO_REELS.map((reel) => {
    const card = createEl('article', 'promo-reel-card');

    const triggerBtn = createEl('button', 'promo-reel-btn');
    triggerBtn.type = 'button';
    triggerBtn.setAttribute('aria-label', `${reel.title} tanıtım videosunu aç`);

    const img = createEl('img', reel.coverPos ? `promo-reel-img ${reel.coverPos}` : 'promo-reel-img');
    img.src = reel.image;
    img.alt = reel.title;
    img.width = reel.imageWidth;
    img.height = reel.imageHeight;
    img.loading = 'lazy';
    img.decoding = 'async';

    const cue = createEl('span', 'promo-reel-cue', '↗');
    cue.setAttribute('aria-hidden', 'true');

    const caption = createEl('div', 'promo-reel-caption');
    caption.append(
      createEl('span', 'promo-reel-kicker', `${reel.tag} • ${reel.youtubeId ? 'Video' : 'Reels'}`),
      createEl('h4', 'promo-reel-title', reel.title)
    );

    triggerBtn.append(img, cue, caption);
    triggerBtn.addEventListener('click', () => openPromoReelModal(reel, triggerBtn));

    card.appendChild(triggerBtn);
    return card;
  });

  track.replaceChildren(...cards);

  function scrollTrack(dir) {
    const step = Math.max(248, Math.round(track.clientWidth * 0.72));
    track.scrollBy({
      left: dir * step,
      behavior: REDUCED_MOTION ? 'auto' : 'smooth'
    });
  }

  function syncArrows() {
    if (!prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth - 4);
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= maxScroll;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollTrack(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollTrack(1));
  track.addEventListener('scroll', syncArrows, { passive: true });
  window.addEventListener('resize', syncArrows, { passive: true });
  syncArrows();
}

/* ---------- 13. Minimal FAQ Accordion ---------- */
function initFaq() {
  const list = document.getElementById('faq-list');
  if (!list) return;

  const nodes = FAQ_ITEMS.map((faq, idx) => {
    const item = createEl('div', idx === 0 ? 'faq-item is-open' : 'faq-item');
    const trigger = createEl('button', 'faq-trigger');
    trigger.type = 'button';
    trigger.setAttribute('aria-expanded', String(idx === 0));
    trigger.append(
      createEl('span', '', faq.q),
      createEl('span', 'faq-plus', '+')
    );

    const panel = createEl('div', 'faq-panel');
    const inner = createEl('div', 'faq-panel-inner');
    inner.appendChild(createEl('p', 'faq-answer', faq.a));
    panel.appendChild(inner);

    trigger.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      nodes.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (opening) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    item.append(trigger, panel);
    return item;
  });

  list.replaceChildren(...nodes);
}

/* ---------- 14. Blog Preview & Reader Modal ---------- */
function openArticleModal(article, trigger) {
  const imgWrap = createEl('div', 'vt-modal-img-wrap');
  const img = createEl('img', 'vt-modal-img');
  img.src = article.image;
  img.alt = article.title;
  img.width = article.imageWidth;
  img.height = article.imageHeight;
  img.decoding = 'async';
  imgWrap.appendChild(img);

  const nodes = [imgWrap];
  article.sections.forEach((sec) => {
    const block = createEl('div', 'vt-article-section');
    block.append(createEl('h3', '', sec.heading), createEl('p', '', sec.body));
    nodes.push(block);
  });

  const actions = createEl('div', 'vt-modal-actions');
  const quoteBtn = createActionButton({
    variant: 'vt-btn-primary',
    label: 'Bu Konuda Teklif Al',
    arrow: '→'
  });
  quoteBtn.addEventListener('click', () => {
    modalCtrl.close();
    prefillQuoteAndScroll('villa-ges', `"${article.title}" rehberiniz hakkında bilgi ve teklif talep ediyorum.`);
  });
  const blogBtn = createActionButton({
    variant: 'vt-btn-ghost-light',
    label: 'Tüm Bilgi Merkezi',
    arrow: '↗',
    tag: 'a',
    href: 'blog.html'
  });
  actions.append(quoteBtn, blogBtn);
  nodes.push(actions);

  modalCtrl.open({
    category: `${article.category} • ${article.date} • ${article.readTime}`,
    title: article.title,
    contentNodes: nodes,
    trigger
  });
}

function initBlogPreview() {
  const grid = document.getElementById('blog-preview-grid');
  if (!grid) return;

  const cards = BLOG_ARTICLES.slice(0, 3).map((article) => {
    const card = createEl('article', 'blog-card');

    const media = createEl('div', 'blog-media');
    const img = createEl('img');
    img.src = article.image;
    img.alt = article.title;
    img.width = article.imageWidth;
    img.height = article.imageHeight;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);

    const body = createEl('div', 'blog-body');
    const meta = createEl('div', 'blog-meta');
    meta.append(
      createEl('span', 'blog-cat', article.category),
      createEl('span', '', `${article.date} • ${article.readTime}`)
    );

    const readBtn = createEl('button', 'vt-link-arrow');
    readBtn.type = 'button';
    readBtn.append(
      createEl('span', '', 'Yazıyı Oku'),
      createEl('span', 'vt-link-arrow-icon', '→')
    );
    readBtn.addEventListener('click', () => openArticleModal(article, readBtn));

    body.append(
      meta,
      createEl('h3', 'blog-card-title', article.title),
      createEl('p', 'blog-excerpt', article.excerpt),
      readBtn
    );

    card.append(media, body);
    return card;
  });

  grid.replaceChildren(...cards);
}

/* ---------- 15. Hardened Server-Backed Quote Form ---------- */
function initQuoteForm() {
  const form = document.getElementById('quote-form');
  const statusBox = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');
  const submitLabel = document.getElementById('form-submit-label');
  if (!form || !statusBox || !submitBtn) return;

  function showStatus(type, msg) {
    statusBox.textContent = msg;
    statusBox.classList.remove('is-success', 'is-error', 'is-visible');
    statusBox.classList.add('is-visible', type === 'success' ? 'is-success' : 'is-error');
  }

  function clearErrors() {
    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
  }

  function hasAngle(val) {
    return val.includes('<') || val.includes('>');
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();

    const fullNameEl = document.getElementById('f-fullName');
    const phoneEl = document.getElementById('f-phone');
    const emailEl = document.getElementById('f-email');
    const cityEl = document.getElementById('f-city');
    const serviceEl = document.getElementById('f-service');
    const messageEl = document.getElementById('f-message');
    const websiteEl = document.getElementById('f-website');
    const consentEl = document.getElementById('f-consent');

    const payload = {
      fullName: (fullNameEl?.value || '').trim(),
      phone: (phoneEl?.value || '').trim(),
      email: (emailEl?.value || '').trim(),
      city: (cityEl?.value || '').trim(),
      service: (serviceEl?.value || '').trim(),
      message: (messageEl?.value || '').trim(),
      website: (websiteEl?.value || '').trim()
    };

    if (payload.fullName.length < 2 || hasAngle(payload.fullName)) {
      fullNameEl?.classList.add('is-invalid');
      showStatus('error', 'Lütfen geçerli bir ad ve soyad giriniz.');
      fullNameEl?.focus();
      return;
    }

    const digits = payload.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      phoneEl?.classList.add('is-invalid');
      showStatus('error', 'Lütfen geçerli bir Türkiye telefon numarası giriniz (Örn: 0542 611 47 25).');
      phoneEl?.focus();
      return;
    }

    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(payload.email)) {
      emailEl?.classList.add('is-invalid');
      showStatus('error', 'Lütfen geçerli bir e-posta adresi giriniz.');
      emailEl?.focus();
      return;
    }

    if (payload.city.length < 2 || hasAngle(payload.city)) {
      cityEl?.classList.add('is-invalid');
      showStatus('error', 'Lütfen il ve ilçe bilgisini giriniz.');
      cityEl?.focus();
      return;
    }

    if (payload.message.length < 10 || hasAngle(payload.message)) {
      messageEl?.classList.add('is-invalid');
      showStatus('error', 'Lütfen proje detayınızı en az 10 karakter olarak giriniz (< ve > kullanılamaz).');
      messageEl?.focus();
      return;
    }

    if (!consentEl?.checked) {
      showStatus('error', 'Devam etmek için iletişim onay kutusunu işaretlemeniz gerekmektedir.');
      consentEl?.focus();
      return;
    }

    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Güvenli Sunucuya İletiliyor...';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (response.ok && data?.ok) {
        const ref = data.requestId ? ` (Talep No: ${data.requestId})` : '';
        showStatus('success', `Talebiniz başarıyla alındı${ref}. Mühendislik ekibimiz en kısa sürede sizinle iletişime geçecektir.`);
        form.reset();
      } else if (response.status === 429) {
        const retry = Number.parseInt(response.headers.get('Retry-After') || '60', 10);
        showStatus('error', `Kısa sürede çok fazla talep gönderildi. Lütfen ${retry} saniye sonra tekrar deneyin veya 0542 611 47 25 hattından ulaşın.`);
      } else {
        showStatus('error', data?.error || 'Talebiniz doğrulanamadı. Lütfen bilgileri kontrol ederek tekrar deneyin.');
      }
    } catch {
      showStatus('error', 'Sunucuya erişilirken bağlantı hatası oluştu. Doğrudan 0542 611 47 25 üzerinden ulaşabilirsiniz.');
    } finally {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Ücretsiz Keşif & Teklif Talebi Gönder';
    }
  });
}

let hasBootstrapped = false;

function bootstrapSite() {
  if (hasBootstrapped) return;
  hasBootstrapped = true;

  const initializers = [
    initCurtain,
    initScrollChrome,
    () => modalCtrl.init(),
    initMobileDrawer,
    initHeroChoreography,
    initCategoryShowcase,
    initObservers,
    initPartnerMarquee,
    initHardwareGrid,
    initCalculator,
    initBatteryCompare,
    initProjectsGallery,
    initPromoReelsShowcase,
    initFaq,
    initBlogPreview,
    initQuoteForm
  ];

  initializers.forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error('[VeraTech Solar] Init warning:', err);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapSite, { once: true });
} else {
  bootstrapSite();
}
