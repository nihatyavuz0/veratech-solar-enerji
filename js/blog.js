/* ==========================================================================
   VERATECH SOLAR ENERJİ — BİLGİ MERKEZİ / BLOG SCRIPT
   Strict CSP Safe: Pure DOM APIs (createElement / textContent / classList)
   ========================================================================== */

import { BLOG_ARTICLES } from './data.js?v=23';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function createActionLink(variant, label, arrow, href, external = false) {
  const a = createEl('a', `vt-btn ${variant}`);
  a.href = href;
  if (external) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  a.append(
    createEl('span', 'vt-btn-label', label),
    createEl('span', 'vt-btn-arrow', arrow)
  );
  return a;
}

function initScrollProgress() {
  const progress = document.getElementById('scroll-progress');
  if (!progress) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.value = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      ticking = false;
    });
  }, { passive: true });
}

function initDrawer() {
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
      window.requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
      });
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      try {
        closeBtn.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors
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
      }, 340);
    }
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.closest('#menu-open-btn')) {
      e.preventDefault();
      setOpen(!drawer.classList.contains('is-open'));
    } else if (target.closest('#menu-close-btn') || target.closest('#drawer-backdrop')) {
      e.preventDefault();
      setOpen(false);
    } else if (target.closest('#mobile-drawer a')) {
      setOpen(false);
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

function initBlogPage() {
  const filterWrap = document.getElementById('blog-category-filters');
  const searchInput = document.getElementById('blog-search');
  const listGrid = document.getElementById('blog-list-grid');
  const modal = document.getElementById('vt-modal');
  const modalBackdrop = document.getElementById('vt-modal-backdrop');
  const modalClose = document.getElementById('vt-modal-close');
  const modalCat = document.getElementById('vt-modal-category');
  const modalTitle = document.getElementById('vt-modal-title');
  const modalBody = document.getElementById('vt-modal-body');

  if (!filterWrap || !listGrid) return;

  let activeCat = 'Tümü';
  let query = '';
  let lastTrigger = null;

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    document.documentElement.classList.remove('no-scroll');
    if (modalBody) {
      try {
        modalBody.replaceChildren();
      } catch {
        modalBody.textContent = '';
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

  function openArticle(article, trigger) {
    if (!modal || !modalCat || !modalTitle || !modalBody) return;
    lastTrigger = trigger;
    modalCat.textContent = `${article.category} • ${article.date} • ${article.readTime}`;
    modalTitle.textContent = article.title;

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
      const secEl = createEl('div', 'vt-article-section');
      secEl.append(createEl('h3', '', sec.heading), createEl('p', '', sec.body));
      nodes.push(secEl);
    });

    const actions = createEl('div', 'vt-modal-actions');
    actions.append(
      createActionLink('vt-btn-primary', 'Ücretsiz Keşif Planla', '→', 'index.html#iletisim'),
      createActionLink('vt-btn-ghost-light', 'WhatsApp ile Danış', '↗', 'https://wa.me/905426114725', true)
    );
    nodes.push(actions);

    modalBody.replaceChildren(...nodes);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (modalClose) modalClose.focus();
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element) || !modal?.classList.contains('is-open')) return;
    if (
      target.closest('#vt-modal-close') ||
      target.closest('[data-modal-close]') ||
      target.closest('#vt-modal-backdrop') ||
      target === modal
    ) {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      e.preventDefault();
      closeModal();
    }
  });

  const categories = ['Tümü', ...new Set(BLOG_ARTICLES.map((a) => a.category))];
  const filterBtns = categories.map((cat, idx) => {
    const btn = createEl('button', idx === 0 ? 'pill-tab-btn is-active' : 'pill-tab-btn', cat);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.addEventListener('click', () => {
      activeCat = cat;
      filterBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-selected', String(act));
      });
      renderArticles();
    });
    return btn;
  });
  filterWrap.replaceChildren(...filterBtns);

  function renderArticles() {
    const normalized = query.trim().toLocaleLowerCase('tr-TR');
    const filtered = BLOG_ARTICLES.filter((article) => {
      const catMatch = activeCat === 'Tümü' || article.category === activeCat;
      if (!catMatch) return false;
      if (!normalized) return true;
      return `${article.title} ${article.excerpt} ${article.category}`.toLocaleLowerCase('tr-TR').includes(normalized);
    });

    if (filtered.length === 0) {
      const empty = createEl('div', 'blog-empty-state');
      empty.append(
        createEl('h3', '', 'Aramanızla eşleşen yazı bulunamadı'),
        createEl('p', '', 'Farklı bir anahtar kelime deneyin veya tüm kategorileri seçin.')
      );
      listGrid.replaceChildren(empty);
      return;
    }

    const cards = filtered.map((article) => {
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

      const btn = createEl('button', 'vt-link-arrow');
      btn.type = 'button';
      btn.append(
        createEl('span', '', 'Yazıyı Oku'),
        createEl('span', 'vt-link-arrow-icon', '→')
      );
      btn.addEventListener('click', () => openArticle(article, btn));

      body.append(
        meta,
        createEl('h2', 'blog-card-title', article.title),
        createEl('p', 'blog-excerpt', article.excerpt),
        btn
      );

      card.append(media, body);
      return card;
    });

    listGrid.replaceChildren(...cards);
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      renderArticles();
    });
  }

  renderArticles();
}

let blogBootstrapped = false;

function bootstrapBlog() {
  if (blogBootstrapped) return;
  blogBootstrapped = true;
  [initScrollProgress, initDrawer, initBlogPage].forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error('[VeraTech Blog] Init warning:', err);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapBlog, { once: true });
} else {
  bootstrapBlog();
}
