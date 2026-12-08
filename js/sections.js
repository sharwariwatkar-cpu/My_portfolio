/**
 * SECTIONS.JS — Renders all portfolio sections, tabs, hover panels & modal.
 */
window.AppSections = (function () {
  let lastFocusedEl = null;
  const $ = (id) => document.getElementById(id), D = () => window.PORTFOLIO_DATA;
  const EP_CLR = ['journey-episode-card--red', 'journey-episode-card--amber', 'journey-episode-card--blue'];
  const MOTIFS = {
    shield: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M60 12L20 28v28c0 27 17 46 40 54 23-8 40-27 40-54V28L60 12z"/><path d="M44 60l11 11 22-24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="60" r="32" stroke-dasharray="4 6" opacity="0.5"/></svg>',
    payments: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="14" y="30" width="92" height="60" rx="10"/><line x1="14" y1="48" x2="106" y2="48"/><rect x="24" y="64" width="24" height="12" rx="3"/><circle cx="86" cy="70" r="7"/><circle cx="95" cy="70" r="7" opacity="0.6"/></svg>',
    tenants: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polygon points="60,16 104,38 60,60 16,38"/><polyline points="16,58 60,80 104,58"/><polyline points="16,78 60,100 104,78"/></svg>'
  };
  const LAUREL = '<svg class="award-laurel" viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M22 40c-9-4-14-14-12-25 4 2 8 6 9 11M14 28c-3-5-2-11 2-15 3 4 4 9 2 13M26 42c-6-6-7-14-4-22 4 3 6 8 5 14"/><path d="M42 40c9-4 14-14 12-25-4 2-8 6-9 11M50 28c3-5 2-11-2-15-3 4-4 9-2 13M38 42c6-6 7-14 4-22-4 3-6 8-5 14"/><circle cx="32" cy="14" r="3" fill="currentColor" stroke="none"/></svg>';
  const h = (t, c, b) => `<${t} class="${c}">${b}</${t}>`;
  const hdr = (e, t, id) => h('div', 'section-header', `<span class="section-eyebrow">${e}</span><h2 class="section-title" id="${id}">${t}</h2>`);
  const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
  const ext = (u) => `href="${u}" target="_blank" rel="noopener noreferrer"`;
  const chip = (t) => `<span class="tech-chip">${t}</span>`;
  const tab = (cls, active, attr, body) => `<button type="button" role="tab" class="${cls}${active ? ' is-active' : ''}" aria-selected="${active}" ${attr}>${body}</button>`;
  const syncTabs = (root, sel, active) => root.querySelectorAll(sel).forEach((el) => {
    el.classList.toggle('is-active', el === active);
    el.setAttribute('aria-selected', String(el === active));
  });

  function dragScroll(el) {
    if (!el) return;
    let down = false, sx = 0, sl = 0;
    el.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      down = true; el.dataset.wasDragged = 'false'; el.classList.add('is-dragging');
      sx = e.pageX - el.offsetLeft; sl = el.scrollLeft;
    });
    window.addEventListener('mouseup', () => {
      if (!down) return;
      down = false; el.classList.remove('is-dragging');
      window.setTimeout(() => { el.dataset.wasDragged = 'false'; }, 60);
    });
    el.addEventListener('mousemove', (e) => {
      if (!down) return;
      const w = e.pageX - el.offsetLeft - sx;
      if (Math.abs(w) > 6) el.dataset.wasDragged = 'true';
      el.scrollLeft = sl - w * 1.2;
    });
  }

  function renderResume() {
    const root = $('resume'); if (!root) return;
    const { profile, resume } = D();
    const blk = (t, l) => h('div', 'resume-block', `<h4 class="resume-subhead">${t}</h4>${l.map((e) => h('div', 'resume-entry', `<div class="resume-entry-top"><span class="resume-entry-title">${e.title}</span><span class="resume-entry-date">${e.date}</span></div><div class="resume-entry-sub">${e.sub}</div><ul class="resume-bullets">${li(e.bullets)}</ul>`)).join('')}`);
    root.innerHTML = `${hdr(resume.eyebrow, resume.title, 'heading-resume')}<div class="resume-layout"><article class="resume-paper reveal-item" aria-label="Resume"><div class="resume-paper-head"><div><h3 class="resume-paper-name">${profile.fullName.toUpperCase()}</h3><p class="resume-paper-role">${profile.tagline}</p></div><div class="resume-paper-contacts">${resume.paperContacts.map((c) => c.href ? `<a ${c.href.startsWith('http') ? ext(c.href) : `href="${c.href}"`}>${c.label}</a>` : `<span>${c.label}</span>`).join('')}</div></div><div class="resume-paper-cols"><div>${blk('EDUCATION', resume.education)}${blk('WORK EXPERIENCE', resume.experience)}${blk('PROJECTS', resume.projects)}</div><div>${h('div', 'resume-block', `<h4 class="resume-subhead">SKILLS</h4>${resume.skillGroups.map((g) => `<p class="resume-skill-group"><strong>${g.label}:</strong> ${g.items}</p>`).join('')}`)}${h('div', 'resume-block', `<h4 class="resume-subhead">ACHIEVEMENTS</h4><ul class="resume-bullets">${li(resume.achievementsSummary)}</ul>`)}${h('div', 'resume-block', `<h4 class="resume-subhead">CERTIFICATIONS</h4><ul class="resume-bullets">${li(resume.certificationsSummary)}</ul>`)}</div></div></article><aside class="resume-sidebar reveal-item" style="--reveal-delay:120ms"><h3 class="resume-sidebar-quote">${resume.sidebarQuote}</h3><p class="resume-sidebar-copy">${resume.sidebarCopy}</p><div class="resume-sidebar-actions"><a ${ext(profile.resumePdf)} class="btn-cream-pill">▶ View Resume</a><a href="${profile.resumePdf}" download="${profile.firstName}_Resume.pdf" class="btn-glass-pill">⬇ Download Resume</a></div><div class="resume-stats-row">${resume.stats.map((s) => h('div', 'resume-stat', `<span class="resume-stat-value">${s.value}</span><span class="resume-stat-label">${s.label}</span>`)).join('')}</div></aside></div>`;
  }

  function renderMoments() {
    const root = $('moments'); if (!root) return;
    const { moments } = D(), defUrl = moments.defaultCertUrl || 'assets/certs/';
    root.innerHTML = `${hdr(moments.eyebrow, moments.title, 'heading-moments')}<div class="awards-grid">${moments.awards.map((a, i) => `<article class="award-card reveal-item" style="--reveal-delay:${i * 70}ms">${LAUREL}<span class="award-tag">${a[0]}</span><h3 class="award-title">${a[1]}</h3><p class="award-org">${a[2]}</p><p class="award-desc">${a[3]}</p><a ${ext(a[5] || defUrl)} class="award-link">${a[4] || 'View certificate'} ↗</a></article>`).join('')}</div><div class="certs-header"><h3 class="certs-subheading">${moments.certsHeading}</h3><div class="cert-filter-bar" role="tablist" aria-label="Filter certifications">${moments.certFilters.map((f, i) => tab('filter-chip', i === 0, `data-cf="${f}"`, f)).join('')}</div></div><div class="certs-grid" id="certs-grid" role="tabpanel"></div>`;
    const grid = $('certs-grid');
    const draw = (f) => {
      const list = f === 'All' ? moments.certifications : moments.certifications.filter((c) => c[0] === f);
      grid.innerHTML = list.map((c) => `<a ${ext(c[2] || defUrl)} class="cert-card"><div class="cert-card-top"><span class="cert-issuer">${c[0]}</span><span class="cert-arrow" aria-hidden="true">↗</span></div><h4 class="cert-title">${c[1]}</h4><span class="cert-view-link">View certificate</span></a>`).join('');
    };
    draw('All');
    root.querySelectorAll('[data-cf]').forEach((b) => b.addEventListener('click', () => {
      syncTabs(root, '[data-cf]', b); grid.classList.add('is-filtering');
      window.setTimeout(() => { draw(b.dataset.cf); grid.classList.remove('is-filtering'); }, 150);
    }));
  }

  function renderSkills() {
    const root = $('skills'); if (!root) return;
    const { skills } = D();
    root.innerHTML = `${hdr(skills.eyebrow, skills.title, 'heading-skills')}<div class="skills-universe-layout"><div class="genres-list" role="tablist" aria-orientation="vertical" aria-label="Skill genres">${skills.genres.map((g, i) => tab('genre-tab', i === 0, `data-gid="${g.id}"`, `<span class="genre-tab-title">${g.name}</span><span class="genre-tab-sub">${g.subtitle}</span>`)).join('')}</div><div class="skills-stage" role="tabpanel"><div><div class="skills-stage-top"><p class="skills-hint">${skills.hint}</p></div><div class="skills-tiles-grid" id="skills-tiles-grid"></div></div><div class="skill-detail-panel" id="skill-detail-panel" aria-live="polite"><p class="skill-detail-title">Inspecting: <span id="skill-detail-name"></span></p><div class="skill-detail-pills" id="skill-detail-pills"></div></div></div></div>`;
    const grid = $('skills-tiles-grid'), dName = $('skill-detail-name'), dPills = $('skill-detail-pills');
    const hl = (ids) => document.querySelectorAll('.poster-card').forEach((c) => c.classList.toggle('is-skill-highlighted', Array.isArray(ids) && ids.includes(c.dataset.projectId)));
    const show = (raw, el) => {
      dName.textContent = raw[0];
      dPills.innerHTML = raw[3].map((r) => `<span class="skill-ref-pill">${r}</span>`).join('');
      grid.querySelectorAll('.skill-tile').forEach((t) => t.classList.remove('is-selected'));
      el?.classList.add('is-selected'); hl(raw[4] || []);
    };
    const draw = (id) => {
      const g = skills.genres.find((x) => x.id === id) || skills.genres[0];
      grid.innerHTML = '';
      g.items.forEach((raw, idx) => {
        const tile = document.createElement('button');
        tile.type = 'button'; tile.className = 'skill-tile'; tile.style.setProperty('--tile-delay', `${idx * 55}ms`);
        tile.innerHTML = `<div class="skill-tile-head"><span class="skill-monogram" style="--skill-color:${raw[2]}">${raw[1]}</span>${raw[5] ? '<span class="skill-primary-badge">PRIMARY</span>' : ''}</div><span class="skill-name">${raw[0]}</span>`;
        ['mouseenter', 'focus', 'click'].forEach((ev) => tile.addEventListener(ev, () => show(raw, tile)));
        grid.appendChild(tile);
      });
      if (g.items[0]) show(g.items[0], grid.firstElementChild);
    };
    draw(skills.genres[0].id);
    root.querySelectorAll('[data-gid]').forEach((t) => t.addEventListener('click', () => { syncTabs(root, '[data-gid]', t); draw(t.dataset.gid); }));
    root.querySelector('.skills-stage')?.addEventListener('mouseleave', () => hl([]));
  }

  function renderOriginals() {
    const root = $('originals'); if (!root) return;
    const { originals } = D();
    root.innerHTML = `<div class="originals-layout"><div class="originals-intro"><div class="section-header" style="margin-bottom:0"><span class="section-eyebrow">${originals.eyebrow}</span><h2 class="section-title" id="heading-originals">${originals.title}</h2></div><p class="section-subtitle-muted">${originals.description}</p><p class="originals-browse-hint">${originals.browseHint}</p></div><div class="originals-track" id="originals-track" role="list" aria-label="Featured projects">${originals.projects.map((p, i) => `<article class="poster-card ${p.theme} reveal-item" style="--reveal-delay:${i * 90}ms" data-project-id="${p.id}" role="listitem" tabindex="0" aria-label="${p.title}"><div class="poster-motif">${MOTIFS[p.motif] || MOTIFS.tenants}</div><div class="poster-top-meta"><span class="poster-watermark">${p.watermark}</span><span class="poster-year">${p.year}</span></div><div class="poster-body"><p class="poster-tags">${p.tags}</p><h3 class="poster-title">${p.title}</h3><p class="poster-desc">${p.shortDesc}</p><div class="poster-chips">${p.stack.slice(0, 4).map(chip).join('')}</div><button type="button" class="btn-white-pill poster-cta" data-open-project="${p.id}">▶ View Project</button></div></article>`).join('')}</div></div>`;
    const track = $('originals-track'); dragScroll(track);
    root.querySelectorAll('[data-open-project]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); openProjectModal(b.dataset.openProject); }));
    root.querySelectorAll('.poster-card').forEach((c) => {
      c.addEventListener('click', () => { if (track?.dataset.wasDragged !== 'true') openProjectModal(c.dataset.projectId); });
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(c.dataset.projectId); } });
    });
  }

  function renderAbout() {
    const root = $('about'); if (!root) return;
    const { profile, about } = D();
    root.innerHTML = `${hdr(about.eyebrow, about.title, 'heading-about')}<div class="about-layout"><div class="about-portrait-card reveal-item"><img src="${profile.portrait}" alt="${profile.fullName} portrait" loading="lazy" /><div class="about-name-tag"><span class="about-tag-eyebrow">${about.badgeLabel}</span><span class="about-tag-name">${profile.fullName}</span></div></div><div class="reveal-item" style="--reveal-delay:110ms"><blockquote class="about-quote">${about.quote}</blockquote><p class="about-attribution">${about.attribution}</p><div class="about-details-grid">${about.details.map((d) => `<div><span class="about-detail-label">${d.label}</span><p class="about-detail-value">${d.value}</p></div>`).join('')}<div class="about-detail-item--full"><span class="about-detail-label">INTERESTS</span><div class="about-interests-chips">${about.interests.map((x) => `<span class="outlined-chip">${x}</span>`).join('')}</div></div></div></div></div>`;
  }

  function renderJourney() {
    const root = $('journey'); if (!root) return;
    const { journey } = D(), def = Math.min(journey.defaultSeasonIndex || 0, journey.seasons.length - 1);
    root.innerHTML = `<div class="section-header section-header-split"><div><span class="section-eyebrow">${journey.eyebrow}</span><h2 class="section-title" id="heading-journey">${journey.title}</h2></div><p class="section-subtitle-muted">${journey.note}</p></div><div class="season-pills-row" role="tablist" aria-label="Journey seasons">${journey.seasons.map((s, i) => tab('season-pill', i === def, `data-si="${i}"`, `${s.pillLabel} ${s.pillSub}`)).join('')}</div><div class="season-stage" id="season-stage" role="tabpanel"></div>`;
    const stage = $('season-stage');
    const draw = (idx) => {
      const s = journey.seasons[idx]; if (!stage || !s) return;
      stage.innerHTML = `<div class="season-header-banner"><span class="season-ghost-code" aria-hidden="true">${s.code}</span><h3 class="season-title">${s.title}</h3><span class="season-meta">${s.year} · ${s.episodes.length} Episodes</span></div><p class="season-summary">${s.summary}</p><div class="season-episodes-grid">${s.episodes.map((ep, ei) => `<article class="journey-episode-card ${EP_CLR[ei % 3]}"><span class="journey-ep-ghost" aria-hidden="true">${ep[0]}</span><div class="journey-ep-top"><span class="journey-ep-code">${s.code} · EPISODE 0${ei + 1}</span><button type="button" class="journey-ep-info-btn" aria-label="Episode info: ${ep[1]}" data-s="${idx}" data-e="${ei}">ⓘ</button></div><div class="journey-ep-body"><h4 class="journey-ep-title">${ep[1]}</h4><span class="journey-ep-year">${ep[2]}</span><p class="journey-ep-desc">${ep[3]}</p></div></article>`).join('')}</div>`;
      stage.querySelectorAll('.journey-ep-info-btn').forEach((b) => b.addEventListener('click', () => {
        const sec = journey.seasons[Number(b.dataset.s)], ei = Number(b.dataset.e);
        if (sec?.episodes[ei]) openEpisodeModal(sec, sec.episodes[ei], ei);
      }));
    };
    draw(def);
    root.querySelectorAll('[data-si]').forEach((p) => p.addEventListener('click', () => {
      syncTabs(root, '[data-si]', p); stage.classList.add('is-switching');
      window.setTimeout(() => { draw(Number(p.dataset.si)); stage.classList.remove('is-switching'); }, 180);
    }));
  }

  function renderTopPicks() {
    const root = $('top-picks'); if (!root) return;
    const { profile, originals, topPicks } = D();
    root.innerHTML = `${hdr(topPicks.eyebrow, profile.firstName.toUpperCase() + topPicks.titleSuffix, 'heading-top-picks')}<div class="top-picks-grid">${topPicks.items.map((pk, i) => {
      const p = originals.projects.find((x) => x.id === pk.projectId);
      return p ? `<div class="top-pick-item reveal-item" style="--reveal-delay:${i * 90}ms" role="button" tabindex="0" data-pick-project="${p.id}" aria-label="Rank ${pk.rank}: ${p.title}"><span class="top-pick-rank" aria-hidden="true">${pk.rank}</span><div class="top-pick-poster ${p.theme}"><span class="top-pick-badge">${pk.badge}</span><div><h3 class="top-pick-title">${p.title}</h3><p class="top-pick-sub">${pk.subtitle}</p><span class="top-pick-action">▶ Open Title Details</span></div></div></div>` : '';
    }).join('')}</div>`;
    root.querySelectorAll('[data-pick-project]').forEach((item) => {
      item.addEventListener('click', () => openProjectModal(item.dataset.pickProject));
      item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(item.dataset.pickProject); } });
    });
  }

  function renderOutroAndFooter() {
    const outroRoot = $('contact'), footerRoot = $('site-footer'), { profile, outro } = D();
    if (outroRoot) {
      let ci = 0;
      const letters = outro.title.split(' ').map((w) => h('span', 'outro-word', w.split('').map((c) => `<span class="outro-letter" style="--char-delay:${(ci++) * 45}ms">${c}</span>`).join(''))).join('');
      outroRoot.innerHTML = `<div class="outro-bottom-glow" aria-hidden="true"></div><div class="outro-inner"><span class="outro-eyebrow">${outro.eyebrow}</span><h2 class="outro-title" id="heading-outro" aria-label="${outro.title}">${letters}</h2><p class="outro-name">${profile.fullName.toUpperCase()}</p><p class="outro-role">${outro.role}</p><div class="outro-actions"><a href="mailto:${profile.email}" class="btn-red-glow">▶ LET'S BUILD</a><a ${ext(profile.linkedin)} class="outro-social-pill">LINKEDIN ↗</a><a ${ext(profile.github)} class="outro-social-pill">GITHUB ↗</a><a href="mailto:${profile.email}" class="outro-social-pill">EMAIL ↗</a></div><div class="outro-replay-links"><button type="button" id="watch-again-btn" class="outro-muted-btn">↻ WATCH AGAIN</button><button type="button" id="replay-opening-btn" class="outro-muted-btn">▶ REPLAY OPENING</button></div></div>`;
      $('watch-again-btn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      $('replay-opening-btn')?.addEventListener('click', () => window.AppIntro?.replayIntro());
    }
    if (footerRoot) {
      footerRoot.innerHTML = `<div class="footer-inner"><div class="brand-wordmark"><span class="brand-s">${profile.brandLetter}</span><span class="brand-series">${profile.brandLabel}</span></div><p class="footer-copy">© ${outro.copyrightYear} ${profile.fullName}. ${outro.disclaimer}</p></div>`;
    }
  }

  function showModalHtml(html) {
    const modal = $('project-modal'), content = $('modal-content'); if (!modal || !content) return;
    lastFocusedEl = document.activeElement; content.innerHTML = html;
    modal.classList.remove('hidden'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
    $('modal-close-btn')?.focus();
  }

  function openProjectModal(id) {
    const p = D().originals.projects.find((x) => x.id === id); if (!p) return;
    showModalHtml(`<div class="modal-banner ${p.theme}"><div class="modal-banner-motif">${MOTIFS[p.motif] || MOTIFS.tenants}</div><p class="modal-eyebrow">${p.watermark} • ${p.tags}</p><h2 class="modal-title" id="modal-title">${p.title}</h2><p class="modal-meta">${p.meta}</p></div><div class="modal-body"><p class="modal-long-desc">${p.longDesc}</p><h3 class="modal-subhead">KEY PRODUCTION FEATURES</h3><ul class="modal-features">${li(p.features)}</ul><h3 class="modal-subhead">TECH STACK</h3><div class="modal-stack-chips">${p.stack.map(chip).join('')}</div><div class="modal-actions"><a ${ext(p.githubUrl)} class="btn-white-pill">GitHub Repository ↗</a><a ${ext(p.liveUrl)} class="btn-glass-pill">Live Preview ↗</a></div></div>`);
  }

  function openEpisodeModal(season, ep, eIdx) {
    showModalHtml(`<div class="modal-banner ${EP_CLR[eIdx % 3]}"><p class="modal-eyebrow">${season.code} · EPISODE 0${eIdx + 1} • ${season.title}</p><h2 class="modal-title" id="modal-title">${ep[1]}</h2><p class="modal-meta">${ep[2]} • ${season.year}</p></div><div class="modal-body"><p class="modal-long-desc">${ep[3]}</p><h3 class="modal-subhead">BEHIND THE SCENES</h3><p class="modal-long-desc" style="margin-bottom:0">${ep[4]}</p></div>`);
  }

  function closeModal() {
    const modal = $('project-modal'); if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open');
    lastFocusedEl?.focus?.();
  }

  function setupModalHandlers() {
    const modal = $('project-modal'); if (!modal) return;
    $('modal-backdrop')?.addEventListener('click', closeModal);
    $('modal-close-btn')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        const f = modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  function init() {
    renderResume(); renderMoments(); renderSkills(); renderOriginals();
    renderAbout(); renderJourney(); renderTopPicks(); renderOutroAndFooter(); setupModalHandlers();
  }

  return { init, openProjectModal, closeModal };
})();
