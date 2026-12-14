/* ==========================================================================
   OBSIDIAN ARCHIVE — BLOG & WRITEUPS INTERACTIVE SCRIPT
   Handles TOC Scroll-Spy, Terminal Copy Buttons, Image Lightbox, & Live Search
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBlogNavbar();
  initBlogScrollProgress();
  initTerminalCopyButtons();
  initTocScrollSpy();
  initMobileTocToggle();
  initImageLightbox();
  initWriteupsArchiveFilters();
});

function initBlogNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
    });
  }
}

function initBlogScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const tocPercent = document.getElementById('toc-read-percent');
  if (!progressBar && !tocPercent) return;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (tocPercent) tocPercent.textContent = `${Math.round(progress)}% read`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

function initTerminalCopyButtons() {
  document.querySelectorAll('.terminal-copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const block = btn.closest('.terminal-block');
      if (!block) return;
      const codeEl = block.querySelector('code');
      const rawText = codeEl ? codeEl.innerText : '';
      if (!rawText) return;

      try {
        await navigator.clipboard.writeText(rawText);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = rawText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      const origHtml = btn.innerHTML;
      btn.classList.add('copied');
      btn.innerHTML = '✓ Copied';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = origHtml;
      }, 1800);
    });
  });
}

function initTocScrollSpy() {
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  if (!tocLinks.length) return;

  const headings = tocLinks
    .map(link => {
      const targetId = link.getAttribute('href')?.replace(/^#/, '');
      const el = targetId ? document.getElementById(targetId) : null;
      return el ? { link, el, id: targetId } : null;
    })
    .filter(Boolean);

  if (!headings.length) return;

  function updateActiveHeading() {
    const offset = 130;
    let active = headings[0];

    for (const item of headings) {
      const rect = item.el.getBoundingClientRect();
      if (rect.top <= offset) {
        active = item;
      } else {
        break;
      }
    }

    // Highlight last section if scrolled to very bottom
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16) {
      active = headings[headings.length - 1];
    }

    tocLinks.forEach(l => l.classList.remove('active'));
    if (active) active.link.classList.add('active');
  }

  tocLinks.forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href')?.replace(/^#/, '');
      const target = id ? document.getElementById(id) : null;
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: y, behavior: 'smooth' });
        history.replaceState(null, '', `#${id}`);
      }
    });
  });

  window.addEventListener('scroll', updateActiveHeading, { passive: true });
  updateActiveHeading();
}

function initMobileTocToggle() {
  const toggleBtn = document.getElementById('toc-toggle-btn');
  const tocNav = document.getElementById('toc-nav');
  if (!toggleBtn || !tocNav) return;

  toggleBtn.addEventListener('click', () => {
    const isCollapsed = tocNav.classList.toggle('collapsed');
    toggleBtn.textContent = isCollapsed ? 'Show' : 'Hide';
    toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
  });
}

function initImageLightbox() {
  const modal = document.getElementById('image-lightbox');
  const modalImg = document.getElementById('lightbox-img');
  const modalCap = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !modalImg) return;

  const openBox = (src, alt, caption) => {
    modalImg.src = src;
    modalImg.alt = alt || '';
    if (modalCap) modalCap.textContent = caption || alt || '';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeBox = () => {
    modal.classList.remove('active');
    modalImg.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.article-figure-img-wrap img, .article-cover-banner img').forEach(img => {
    img.addEventListener('click', () => {
      const fig = img.closest('.article-figure');
      const capEl = fig ? fig.querySelector('.article-figcaption-text') : null;
      openBox(img.src, img.alt, capEl ? capEl.textContent : img.alt);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeBox);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeBox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeBox();
  });
}

function initWriteupsArchiveFilters() {
  const grid = document.getElementById('writeup-cards-grid');
  if (!grid) return;

  const searchInput = document.getElementById('writeup-search-input');
  const countEl = document.getElementById('writeups-results-count');
  const cards = Array.from(grid.querySelectorAll('.writeup-card'));

  const state = {
    query: '',
    platform: 'all',
    difficulty: 'all',
    category: 'all'
  };

  // Support URL query params e.g. ?category=Writeups&platform=Hack+The+Box
  const params = new URLSearchParams(window.location.search);
  if (params.get('category')) state.category = params.get('category');
  if (params.get('platform')) state.platform = params.get('platform');
  if (params.get('difficulty')) state.difficulty = params.get('difficulty');
  if (params.get('q')) {
    state.query = params.get('q');
    if (searchInput) searchInput.value = state.query;
  }

  function syncChipActiveStates() {
    document.querySelectorAll('.filter-chip[data-filter-type]').forEach(chip => {
      const type = chip.getAttribute('data-filter-type');
      const val = chip.getAttribute('data-filter-value');
      if (state[type] === val) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });
  }

  function applyFilters() {
    const q = state.query.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
      const cardPlatform = (card.getAttribute('data-platform') || '').toLowerCase();
      const cardDiff = (card.getAttribute('data-difficulty') || '').toLowerCase();
      const cardCat = (card.getAttribute('data-category') || '').toLowerCase();
      const searchText = (card.getAttribute('data-search') || '').toLowerCase();

      const matchQuery = !q || searchText.includes(q);
      const matchPlatform = state.platform === 'all' || cardPlatform === state.platform.toLowerCase();
      const matchDiff = state.difficulty === 'all' || cardDiff === state.difficulty.toLowerCase();
      const matchCat = state.category === 'all' || cardCat === state.category.toLowerCase();

      if (matchQuery && matchPlatform && matchDiff && matchCat) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${cards.length} writeup${cards.length === 1 ? '' : 's'}`;
    }

    const emptyEl = document.getElementById('writeups-empty-state');
    if (emptyEl) {
      emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  document.querySelectorAll('.filter-chip[data-filter-type]').forEach(chip => {
    chip.addEventListener('click', () => {
      const type = chip.getAttribute('data-filter-type');
      const val = chip.getAttribute('data-filter-value');
      state[type] = val;
      syncChipActiveStates();
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      applyFilters();
    });
  }

  syncChipActiveStates();
  applyFilters();
}
