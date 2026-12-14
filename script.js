/* ============================================
   ASHIK RASUL — OBSIDIAN ARCHIVE PORTFOLIO JS
   Navigation | Scroll | Animations | Indicators
   ============================================ */

document.addEventListener('DOMContentLoaded', async () => {
  initNavbar();
  initScrollProgress();
  initCurrentYear();

  // Hydrate content dynamically from CMS API / JSON
  await loadDynamicPortfolioContent();

  initSectionIndicator();
  initScrollAnimations();
  initSmoothScrollLinks();
  initProjectHoverEffects();
  initWriteupHoverEffects();
});

/* ============================================
   NAVBAR
   ============================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navbar) return;

  // Scroll effect — add 'scrolled' class
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
  }, { passive: true });

  // Mobile toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
    });
  }

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navToggle) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll('.section');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

/* ============================================
   SCROLL PROGRESS BAR
   ============================================ */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ============================================
   SECTION INDICATOR (Left-side label)
   ============================================ */
function initSectionIndicator() {
  const indicator = document.getElementById('section-indicator');
  if (!indicator) return;

  const indicatorText = indicator.querySelector('.section-indicator-text');
  if (!indicatorText) return;

  const sectionNames = {
    'home': 'home',
    'about': 'about',
    'skills': 'skills',
    'projects': 'projects',
    'ctf-writeups': 'writeups',
    'archives': 'archives',
  };

  function updateIndicator() {
    const sections = document.querySelectorAll('.section');
    const scrollPos = window.scrollY + window.innerHeight / 3;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        const name = sectionNames[sectionId] || sectionId;
        indicatorText.textContent = name;
      }
    });
  }

  window.addEventListener('scroll', updateIndicator, { passive: true });
  updateIndicator();
}

/* ============================================
   SCROLL ANIMATIONS (Intersection Observer)
   ============================================ */
function initScrollAnimations() {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Add reveal classes to elements
  const revealSelectors = [
    '.section-header',
    '.about-profile',
    '.about-dossier',
    '.about-education',
    '.timeline-item',
    '.skill-category',
    '.project-entry',
    '.writeup-entry',
    '.archive-year',
    '.archive-entry',
  ];

  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
      // If reduced motion, make visible immediately
      if (prefersReducedMotion) {
        el.classList.add('visible');
      }
    });
  });

  // Add stagger to grids/lists
  const staggerSelectors = [
    '.skills-index',
    '.writeups-list',
  ];

  staggerSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal-stagger');
      if (prefersReducedMotion) {
        el.classList.add('visible');
      }
    });
  });

  if (prefersReducedMotion) return;

  // Create observer
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
    observer.observe(el);
  });
}

/* ============================================
   SMOOTH SCROLL FOR NAV LINKS
   ============================================ */
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = 60; // --nav-height
        const targetPos = targetElement.offsetTop - navHeight;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth',
        });
      }
    });
  });
}

/* ============================================
   PROJECT HOVER EFFECTS
   ============================================ */
function initProjectHoverEffects() {
  const projects = document.querySelectorAll('.project-entry');
  projects.forEach(project => {
    project.addEventListener('mouseenter', () => {
      project.classList.add('hovered');
    });
    project.addEventListener('mouseleave', () => {
      project.classList.remove('hovered');
    });
  });
}

/* ============================================
   WRITEUP HOVER EFFECTS
   ============================================ */
function initWriteupHoverEffects() {
  const writeups = document.querySelectorAll('.writeup-entry');
  writeups.forEach(writeup => {
    writeup.addEventListener('mouseenter', () => {
      writeup.classList.add('hovered');
    });
    writeup.addEventListener('mouseleave', () => {
      writeup.classList.remove('hovered');
    });
  });
}

/* ============================================
   CURRENT YEAR
   ============================================ */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ============================================
   CMS DYNAMIC CONTENT HYDRATION
   Fetches structured data from local CMS API / JSON
   and updates the DOM seamlessly.
   ============================================ */
async function loadDynamicPortfolioContent() {
  const fetchJson = async (path) => {
    try {
      // Add cache buster timestamp so local edits reload instantly
      const url = path.includes('?') ? `${path}&v=${Date.now()}` : `${path}?v=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      return res.ok ? await res.json() : null;
    } catch (e) {
      return null;
    }
  };

  try {
    const [aboutDoc, skillsDoc, projectsDoc, writingDoc, archivesDoc] = await Promise.all([
      fetchJson('content/about.json'),
      fetchJson('content/skills.json'),
      fetchJson('content/projects.json'),
      fetchJson('content/writing.json'),
      fetchJson('content/archives.json')
    ]);

    if (aboutDoc) {
      if (aboutDoc.hero) hydrateHero(aboutDoc.hero);
      hydrateAbout(aboutDoc);
      if (aboutDoc.footer) hydrateFooter(aboutDoc.footer);
    }
    if (skillsDoc) hydrateSkills(skillsDoc);
    if (projectsDoc) hydrateProjects(projectsDoc);
    if (writingDoc) hydrateWriteups(writingDoc);
    if (archivesDoc) hydrateArchives(archivesDoc);
  } catch (err) {
    console.warn('Portfolio content loading warning:', err);
  }
}

function escapeHtml(str) {
  if (typeof str !== 'string') return String(str || '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '#';
  let clean = url.trim();
  // Strip leading slash from /uploads/ for GitHub Pages subpath compatibility
  if (clean.startsWith('/uploads/')) {
    clean = clean.substring(1);
  }
  if (/^(https?:\/\/|\/|#|mailto:|uploads\/|\.\/)/i.test(clean)) {
    return clean;
  }
  return '#';
}

function hydrateHero(hero) {
  const caseIdVal = document.querySelector('.hero-case-id .case-id-value');
  if (caseIdVal && hero.case_id) caseIdVal.textContent = hero.case_id;

  const prefix = document.querySelector('.hero-prefix');
  if (prefix && hero.prefix) prefix.textContent = hero.prefix;

  const firstName = document.querySelector('.hero-name-first');
  if (firstName && hero.first_name) firstName.textContent = hero.first_name;

  const lastName = document.querySelector('.hero-name-last');
  if (lastName && hero.last_name) lastName.textContent = hero.last_name;

  const alias = document.querySelector('.hero-alias');
  if (alias && hero.alias) {
    alias.innerHTML = `&gt; a.k.a <span class="accent">${escapeHtml(hero.alias)}</span>`;
  }

  const desc = document.querySelector('.hero-description');
  if (desc && hero.description) desc.textContent = hero.description;

  const statsContainer = document.querySelector('.hero-stats');
  if (statsContainer && Array.isArray(hero.stats) && hero.stats.length) {
    statsContainer.innerHTML = hero.stats.map((st, i) => `
      <span class="stat-item"><span class="stat-label">${escapeHtml(st.label)}</span> <span class="stat-value ${st.is_active ? 'active' : ''}">${escapeHtml(st.value)}</span></span>
      ${i < hero.stats.length - 1 ? '<span class="stat-divider">/</span>' : ''}
    `).join('');
  }

  const actionsContainer = document.querySelector('.hero-actions');
  if (actionsContainer && Array.isArray(hero.actions) && hero.actions.length) {
    actionsContainer.innerHTML = hero.actions.map(act => {
      const href = sanitizeUrl(act.url || act.href || '#');
      const style = act.style || act.btn_class || 'btn-primary';
      const isExt = act.is_external || href.startsWith('http');
      return `
        <a href="${href}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn ${escapeHtml(style)} mono">
          ${escapeHtml(act.label)} ${(act.has_arrow || isExt) ? '<span class="btn-arrow">&rarr;</span>' : ''}
        </a>
      `;
    }).join('');
  }

  const scanRef = document.querySelector('.hero-visual text');
  if (scanRef && hero.scan_ref) scanRef.textContent = hero.scan_ref;
}

function hydrateAbout(about) {
  const section = document.getElementById('about');
  if (!section) return;

  const indexEl = section.querySelector('.section-index');
  if (indexEl && about.section_index) indexEl.textContent = about.section_index;

  const titleEl = section.querySelector('.section-title');
  if (titleEl && about.section_title) titleEl.textContent = about.section_title;

  const profileEl = section.querySelector('.about-profile');
  if (profileEl && Array.isArray(about.paragraphs)) {
    profileEl.innerHTML = about.paragraphs.map(p => `
      <p class="profile-text">${escapeHtml(p.text)}</p>
    `).join('');
  }

  const dossierBody = section.querySelector('.dossier-body');
  if (dossierBody && Array.isArray(about.dossier)) {
    dossierBody.innerHTML = about.dossier.map(f => `
      <div class="dossier-field">
        <span class="field-label">${escapeHtml(f.label)}</span>
        <span class="field-value ${f.is_accent ? 'accent' : ''}">${escapeHtml(f.value)}</span>
      </div>
    `).join('');
  }

  const timeline = section.querySelector('.timeline');
  if (timeline && Array.isArray(about.education)) {
    timeline.innerHTML = about.education.map(edu => `
      <div class="timeline-item">
        <div class="timeline-marker ${escapeHtml(edu.status_type || 'completed')}"></div>
        <div class="timeline-content">
          <div class="timeline-status mono">
            <span class="status-badge ${escapeHtml(edu.status_type || 'completed')}">${escapeHtml(edu.status || 'COMPLETED')}</span>
            ${edu.has_pulse ? '<span class="pulse-dot"></span>' : ''}
          </div>
          <h4 class="timeline-title">${escapeHtml(edu.title)}</h4>
          <p class="timeline-detail mono">${escapeHtml(edu.detail)}</p>
          <p class="timeline-description">${escapeHtml(edu.description)}</p>
        </div>
      </div>
    `).join('');
  }
}

function hydrateSkills(skills) {
  const section = document.getElementById('skills');
  if (!section) return;

  const indexEl = section.querySelector('.section-index');
  if (indexEl && skills.section_index) indexEl.textContent = skills.section_index;

  const titleEl = section.querySelector('.section-title');
  if (titleEl && skills.section_title) titleEl.textContent = skills.section_title;

  const introEl = section.querySelector('.skills-intro-text');
  if (introEl && skills.intro_text) introEl.textContent = skills.intro_text;

  const indexContainer = section.querySelector('.skills-index');
  if (indexContainer && Array.isArray(skills.categories)) {
    indexContainer.innerHTML = skills.categories.map(cat => `
      <div class="skill-category" data-category="${escapeHtml(cat.slug || 'custom')}">
        <div class="skill-category-header">
          <span class="skill-category-number mono">${escapeHtml(cat.number)}</span>
          <h3 class="skill-category-title mono">${escapeHtml(cat.title)}</h3>
        </div>
        <div class="skill-tags">
          ${(cat.skills || []).map(s => `<span class="skill-tag mono">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

function hydrateProjects(projects) {
  const section = document.getElementById('projects');
  if (!section) return;

  const indexEl = section.querySelector('.section-index');
  if (indexEl && projects.section_index) indexEl.textContent = projects.section_index;

  const titleEl = section.querySelector('.section-title');
  if (titleEl && projects.section_title) titleEl.textContent = projects.section_title;

  const grid = section.querySelector('.projects-grid');
  if (grid && Array.isArray(projects.items)) {
    grid.innerHTML = projects.items.map(p => `
      <div class="project-entry">
        <div class="project-entry-header">
          <span class="project-case-id mono">${escapeHtml(p.case_id || 'CASE-001')}</span>
          <span class="project-status ${escapeHtml(p.status_class || 'active')} mono">${escapeHtml(p.status || 'ACTIVE')}</span>
        </div>
        <div class="project-entry-body">
          <div class="project-info">
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-description">${escapeHtml(p.description)}</p>
            ${p.approach ? `<p class="project-approach mono">Approach: ${escapeHtml(p.approach)}</p>` : ''}
          </div>
          ${p.image_url ? `
            <div class="project-image-wrapper">
              <img src="${sanitizeUrl(p.image_url)}" alt="${escapeHtml(p.title)}" class="project-image" loading="lazy" />
            </div>
          ` : ''}
          <div class="project-meta">
            <span class="project-meta-label mono">Technologies</span>
            <div class="project-tags">
              ${(p.tags || []).map(t => `<span class="project-tag mono">${escapeHtml(t)}</span>`).join('')}
            </div>
            ${(p.links || []).map(l => `
              <a href="${sanitizeUrl(l.url)}" target="_blank" rel="noopener noreferrer" class="project-link mono">
                ${escapeHtml(l.title)} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }
}

function writeupSlugify(text, fallback = 'writeup') {
  let s = String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  s = s.replace(/admin/g, 'post');
  return s || fallback;
}

function hydrateWriteups(writeups) {
  const section = document.getElementById('ctf-writeups');
  if (!section) return;

  const indexEl = section.querySelector('.section-index');
  if (indexEl && writeups.section_index) indexEl.textContent = writeups.section_index;

  const titleEl = section.querySelector('.section-title');
  if (titleEl && writeups.section_title) titleEl.textContent = writeups.section_title;

  const headerEl = section.querySelector('.section-header');
  if (headerEl && !headerEl.querySelector('.section-all-link')) {
    const allLink = document.createElement('a');
    allLink.href = 'blog/writeups/index.html';
    allLink.className = 'section-all-link mono';
    allLink.innerHTML = 'All Writeups &rarr;';
    headerEl.appendChild(allLink);
  }

  const list = section.querySelector('.writeups-list');
  if (list && Array.isArray(writeups.items)) {
    list.innerHTML = writeups.items.map((w, idx) => {
      const hasBlocks = Array.isArray(w.blocks) && w.blocks.length > 0;
      const hasMarkdown = typeof w.markdown === 'string' && w.markdown.trim().length > 0;
      const mode = String(w.article_mode || '').toLowerCase();
      const useInternalPage = mode !== 'external' && (mode === 'page' || hasBlocks || hasMarkdown);
      const slug = writeupSlugify(w.slug || w.title, `writeup-${idx + 1}`);
      const extUrl = sanitizeUrl((w.links && w.links[0]?.url) || '#');
      const primaryUrl = useInternalPage ? `blog/writeups/${slug}/index.html` : (extUrl !== '#' ? extUrl : `blog/writeups/${slug}/index.html`);
      const isExt = !useInternalPage && extUrl !== '#';
      const targetAttrs = isExt ? 'target="_blank" rel="noopener noreferrer"' : '';
      let readLabel = escapeHtml((w.links && w.links[0]?.title) || 'Read');
      if (!isExt && readLabel === 'Read') readLabel = 'Read Writeup';

      return `
        <a href="${primaryUrl}" class="writeup-entry" ${targetAttrs}>
          <span class="writeup-entry-number">${escapeHtml(w.number || '01')}</span>
          <div class="writeup-entry-content">
            <div class="writeup-meta mono">
              <span class="writeup-date">${escapeHtml(w.date || '2025')}</span>
              ${w.platform ? `<span class="writeup-date">${escapeHtml(w.platform)}</span>` : ''}
              <span class="writeup-difficulty ${escapeHtml(w.difficulty_class || 'easy')}">${escapeHtml(w.difficulty || 'Easy')}</span>
            </div>
            <h3 class="writeup-title">${escapeHtml(w.title)}</h3>
            <p class="writeup-excerpt">${escapeHtml(w.excerpt)}</p>
          </div>
          ${w.cover_image ? `
            <div class="writeup-cover-wrapper">
              <img src="${sanitizeUrl(w.cover_image)}" alt="${escapeHtml(w.title)}" class="writeup-cover" loading="lazy" />
            </div>
          ` : ''}
          <div class="writeup-entry-tags">
            <div class="writeup-tags">
              ${(w.tags || []).map(t => `<span class="writeup-tag mono">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="writeup-read mono">${readLabel} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
          </div>
        </a>
      `;
    }).join('');
  }
}

function hydrateArchives(archives) {
  const section = document.getElementById('archives');
  if (!section) return;

  const indexEl = section.querySelector('.section-index');
  if (indexEl && archives.section_index) indexEl.textContent = archives.section_index;

  const titleEl = section.querySelector('.section-title');
  if (titleEl && archives.section_title) titleEl.textContent = archives.section_title;

  const container = section.querySelector('.archives-container');
  if (!container || !Array.isArray(archives.items)) return;

  // Group by year
  const yearsMap = {};
  archives.items.forEach(item => {
    const yr = String(item.year || '2025');
    if (!yearsMap[yr]) yearsMap[yr] = [];
    yearsMap[yr].push(item);
  });

  const sortedYears = Object.keys(yearsMap).sort((a, b) => b.localeCompare(a));

  container.innerHTML = sortedYears.map(yr => {
    const entries = yearsMap[yr];
    const countText = entries.length === 1 ? '1 entry' : `${entries.length} entries`;

    return `
      <div class="archive-year">
        <h3 class="archive-year-title">
          <span class="archive-year-num">${escapeHtml(yr)}</span>
          <span class="archive-year-line"></span>
          <span class="archive-year-count mono">${escapeHtml(countText)}</span>
        </h3>
        <div class="archive-entries">
          ${entries.map(e => `
            <div class="archive-entry">
              <span class="archive-date mono">${escapeHtml(e.date)}</span>
              <div class="archive-info">
                <span class="archive-type ${escapeHtml(e.type_class || 'writeup')} mono">${escapeHtml(e.type || 'WRITEUP')}</span>
                <h4 class="archive-title">${escapeHtml(e.title)}</h4>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function hydrateFooter(footer) {
  const tagline = document.querySelector('.footer-tagline');
  if (tagline && footer.tagline) tagline.textContent = footer.tagline;

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}


