/**
 * HOME.JS — Navbar, Hero Population & Parallax, Continue Exploring Carousel
 */
window.AppHome = (function () {
  const $ = (id) => document.getElementById(id);

  function renderBrandAndHero() {
    const { profile } = window.PORTFOLIO_DATA;
    document.title = profile.pageTitle;
    if ($('nav-brand-letter')) $('nav-brand-letter').textContent = profile.brandLetter;
    if ($('nav-brand-label')) $('nav-brand-label').textContent = profile.brandLabel;
    if ($('hero-brand-letter')) $('hero-brand-letter').textContent = profile.brandLetter;
    if ($('hero-brand-label')) $('hero-brand-label').textContent = profile.brandLabel;

    const heroName = $('hero-name');
    if (heroName) {
      const up = profile.firstName.toUpperCase(), cut = Math.min(profile.accentPrefixLength || 2, up.length);
      heroName.innerHTML = `<span class="hero-name-accent">${up.slice(0, cut)}</span>${up.slice(cut)}`;
    }
    if ($('hero-series-sub')) $('hero-series-sub').textContent = profile.seriesSubtitle;
    const meta = $('hero-meta-row');
    if (meta) meta.innerHTML = `<span class="hero-meta-badge">${profile.metaBadge}</span><span>${profile.metaItems.join(' • ')}</span>`;
    if ($('hero-role-line')) $('hero-role-line').textContent = profile.tagline;
    if ($('hero-description')) $('hero-description').textContent = profile.heroDescription;
    if ($('hero-resume-link')) $('hero-resume-link').href = profile.resumePdf;
    const img = $('hero-portrait-img');
    if (img) { img.src = profile.portrait; img.alt = `${profile.fullName} portrait`; }

    const chips = $('hero-chips-layer');
    if (chips) {
      chips.innerHTML = profile.heroChips.map((c, i) => `<div class="hero-float-chip ${i === 0 ? 'hero-float-chip--top' : 'hero-float-chip--bottom'}"><span class="chip-primary">${c.primary}</span><span class="chip-secondary">${c.secondary}</span></div>`).join('');
    }
  }

  function renderNavLinks(navOrder) {
    const labels = window.PORTFOLIO_DATA.sectionLabels;
    const fill = (el, close) => {
      if (!el) return;
      el.innerHTML = navOrder.map((id, i) => `<a href="#${id}" class="nav-link${i === 0 ? ' is-active' : ''}" data-nav-target="${id}">${labels[id] || id}</a>`).join('');
      if (close) el.querySelectorAll('.nav-link').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    };
    fill($('navbar-links'), false);
    fill($('mobile-drawer-nav'), true);
  }

  function setMenu(open) {
    const btn = $('mobile-menu-btn'), drw = $('mobile-drawer');
    if (!btn || !drw) return;
    btn.setAttribute('aria-expanded', String(open));
    drw.setAttribute('aria-hidden', String(!open));
    drw.classList.toggle('is-open', open);
  }

  function renderCarousel() {
    const track = $('continue-carousel-track');
    if (!track) return;
    track.innerHTML = '';
    window.PORTFOLIO_DATA.continueExploring.forEach((ep, idx) => {
      const epNum = `0${idx + 1}`, epLabel = ep.episode || `EPISODE ${epNum}`;
      const card = document.createElement('button');
      card.type = 'button'; card.className = `episode-card ${ep.theme}`; card.dataset.targetSection = ep.target;
      card.setAttribute('role', 'listitem'); card.setAttribute('aria-label', `${epLabel}: ${ep.title}`);
      card.innerHTML = `<span class="episode-ghost" aria-hidden="true">${ep.ghost || epNum}</span><span class="episode-play-badge" aria-hidden="true">▶</span><div class="episode-card-body"><span class="episode-label">${epLabel}</span><h3 class="episode-title">${ep.title}</h3>${ep.sub ? `<p class="episode-sub">${ep.sub}</p>` : ''}</div><div class="episode-progress-track" aria-hidden="true"><div class="episode-progress-fill" data-progress-for="${ep.target}"></div></div>`;
      card.addEventListener('click', () => { if (track.dataset.wasDragged !== 'true') $(ep.target)?.scrollIntoView({ behavior: 'smooth' }); });
      card.addEventListener('mouseenter', () => {
        const all = Array.from(track.querySelectorAll('.episode-card')), idx = all.indexOf(card);
        all.forEach((c, i) => { c.classList.toggle('push-left', i < idx); c.classList.toggle('push-right', i > idx); });
      });
      card.addEventListener('mouseleave', () => track.querySelectorAll('.episode-card').forEach((c) => c.classList.remove('push-left', 'push-right')));
      track.appendChild(card);
    });
  }

  function setupInteractions() {
    const track = $('continue-carousel-track');
    if (track) {
      $('carousel-prev')?.addEventListener('click', () => track.scrollBy({ left: -300, behavior: 'smooth' }));
      $('carousel-next')?.addEventListener('click', () => track.scrollBy({ left: 300, behavior: 'smooth' }));
      track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: 300, behavior: 'smooth' }); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -300, behavior: 'smooth' }); }
      });
      let down = false, startX = 0, sLeft = 0;
      track.addEventListener('mousedown', (e) => { down = true; track.dataset.wasDragged = 'false'; track.classList.add('is-dragging'); startX = e.pageX - track.offsetLeft; sLeft = track.scrollLeft; });
      window.addEventListener('mouseup', () => { if (!down) return; down = false; track.classList.remove('is-dragging'); window.setTimeout(() => { track.dataset.wasDragged = 'false'; }, 60); });
      track.addEventListener('mousemove', (e) => { if (!down) return; const w = e.pageX - track.offsetLeft - startX; if (Math.abs(w) > 6) track.dataset.wasDragged = 'true'; track.scrollLeft = sLeft - w * 1.25; });
    }

    $('hero-play-intro')?.addEventListener('click', () => window.AppIntro?.replayIntro());
    $('hero-info-btn')?.addEventListener('click', () => $('about')?.scrollIntoView({ behavior: 'smooth' }));
    $('mobile-menu-btn')?.addEventListener('click', () => setMenu($('mobile-menu-btn').getAttribute('aria-expanded') !== 'true'));
    $('mobile-cta-btn')?.addEventListener('click', () => setMenu(false));

    const hero = $('home'), stage = $('hero-portrait-stage');
    if (hero && stage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        stage.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * 12}px, ${((e.clientY - r.top) / r.height - 0.5) * 8}px, 0)`;
      });
      hero.addEventListener('mouseleave', () => { stage.style.transform = 'translate3d(0,0,0)'; });
    }
  }

  function init() { renderBrandAndHero(); renderCarousel(); setupInteractions(); }
  return { init, renderNavLinks };
})();
