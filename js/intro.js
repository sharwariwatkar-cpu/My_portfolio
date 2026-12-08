/**
 * INTRO.JS — Splash Sequence, Optional Web Audio, Profile Picker & Reordering
 */
window.AppIntro = (function () {
  const STORAGE_KEY = 'sharvari_series_profile';
  let splashTimers = [], toastTimer = null, soundEnabled = false, audioCtx = null, activeProfileId = 'main';
  const $ = (id) => document.getElementById(id);

  function getSavedProfileId() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && window.PORTFOLIO_DATA.viewerProfiles.some((p) => p.id === saved)) return saved;
    } catch (_) {}
    return 'main';
  }

  function saveProfileId(id) {
    try { window.localStorage.setItem(STORAGE_KEY, id); } catch (_) {}
  }

  function playTaDum() {
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [{ t: now, freqs: [65.41, 98], dur: 0.24, g: 0.14 }, { t: now + 0.22, freqs: [55, 110, 164.81], dur: 0.85, g: 0.18 }].forEach((b) => {
        b.freqs.forEach((f) => {
          const osc = audioCtx.createOscillator(), gn = audioCtx.createGain();
          osc.type = 'triangle'; osc.frequency.setValueAtTime(f, b.t);
          gn.gain.setValueAtTime(0.0001, b.t);
          gn.gain.exponentialRampToValueAtTime(b.g, b.t + 0.03);
          gn.gain.exponentialRampToValueAtTime(0.0001, b.t + b.dur);
          osc.connect(gn); gn.connect(audioCtx.destination);
          osc.start(b.t); osc.stop(b.t + b.dur + 0.02);
        });
      });
    } catch (_) {}
  }

  function clearTimers() {
    splashTimers.forEach((id) => window.clearTimeout(id));
    splashTimers = [];
  }

  function populateSplash() {
    const d = window.PORTFOLIO_DATA.profile;
    const credit = $('splash-credit'), title = $('splash-main-title'), sub = $('splash-series-sub'), img = $('splash-portrait-img'), tag = $('splash-tagline');
    if (credit) credit.textContent = `A ${d.fullName.toUpperCase()} ORIGINAL`;
    if (sub) sub.textContent = d.seriesSubtitle;
    if (img) { img.src = d.portrait; img.alt = `${d.fullName} portrait`; }
    if (tag) tag.textContent = d.tagline;
    if (title) {
      const up = d.firstName.toUpperCase();
      title.setAttribute('aria-label', up);
      title.innerHTML = up.split('').map((c, i) => `<span class="splash-letter" style="--char-delay:${i * 65}ms">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    }
  }

  function startSplash() {
    const splash = $('intro-splash'), picker = $('profile-picker'), shell = $('app-shell');
    if (!splash) return;
    clearTimers(); populateSplash();
    document.body.classList.add('is-intro-active');
    shell?.classList.add('hidden');
    if (picker) { picker.classList.add('hidden'); picker.classList.remove('is-visible', 'is-exiting'); }
    splash.classList.remove('hidden', 'is-exiting', 'phase-credit', 'phase-title', 'phase-portrait', 'phase-ready');
    void splash.offsetWidth;
    [[60, 'phase-credit'], [900, 'phase-title'], [2100, 'phase-ready'], [3250, 'phase-portrait']].forEach(([ms, cls]) => {
      splashTimers.push(window.setTimeout(() => splash.classList.add(cls), ms));
    });
    splashTimers.push(window.setTimeout(toPicker, 6800));
  }

  function toPicker() {
    const splash = $('intro-splash');
    clearTimers();
    if (!splash || splash.classList.contains('hidden')) { showPicker(); return; }
    splash.classList.add('is-exiting');
    window.setTimeout(() => { splash.classList.add('hidden'); splash.classList.remove('is-exiting'); showPicker(); }, 550);
  }

  function renderPicker() {
    const grid = $('profile-grid'), note = $('picker-footnote'), data = window.PORTFOLIO_DATA, savedId = getSavedProfileId();
    if (note) note.textContent = `Every profile watches the same true story of ${data.profile.fullName.toUpperCase()} — it only changes what plays first.`;
    if (!grid) return;
    grid.innerHTML = '';
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    data.viewerProfiles.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'profile-card'; btn.dataset.profileId = p.id;
      btn.setAttribute('role', 'listitem'); btn.setAttribute('aria-label', `${p.name}: ${p.sub}`);
      btn.innerHTML = `<div class="profile-tile ${p.tileClass}">${p.usePhoto ? `<img src="${data.profile.portrait}" alt="${p.name} profile portrait" class="profile-tile-photo" />` : `<span class="profile-tile-glyph">${esc(p.glyph)}</span>`}${p.badge ? `<span class="profile-main-badge">${p.badge}</span>` : ''}${savedId === p.id && savedId !== 'main' ? '<span class="profile-last-badge">LAST WATCHED</span>' : ''}<span class="profile-hover-play" aria-hidden="true">▶</span></div><span class="profile-label">${p.name}</span><span class="profile-sub">${p.sub}</span>`;
      btn.addEventListener('click', () => { playTaDum(); selectProfile(p.id, true); });
      grid.appendChild(btn);
    });
  }

  function showPicker() {
    const picker = $('profile-picker');
    if (!picker) return;
    renderPicker();
    document.body.classList.add('is-intro-active');
    picker.classList.remove('hidden', 'is-exiting');
    window.requestAnimationFrame(() => picker.classList.add('is-visible'));
  }

  function updateAvatar(p) {
    const inner = $('navbar-avatar-inner'), btn = $('profile-avatar-btn');
    if (!inner) return;
    inner.style.background = p.avatarBg;
    if (p.usePhoto) {
      inner.innerHTML = `<img src="${window.PORTFOLIO_DATA.profile.portrait}" alt="${p.name} avatar" />`;
    } else {
      inner.textContent = p.glyph;
    }
    btn?.setAttribute('title', `Watching as ${p.name} — click to switch`);
  }

  function applyOrder(p) {
    const root = $('dynamic-sections-root');
    if (root) p.sectionOrder.forEach((id) => { const s = $(id); if (s) root.appendChild(s); });
    window.AppHome?.renderNavLinks(p.navOrder);
  }

  function showToast(msg) {
    const t = $('profile-toast');
    if (!t) return;
    window.clearTimeout(toastTimer);
    t.textContent = msg; t.setAttribute('aria-hidden', 'false'); t.classList.add('is-visible');
    toastTimer = window.setTimeout(() => { t.classList.remove('is-visible'); t.setAttribute('aria-hidden', 'true'); }, 3100);
  }

  function selectProfile(id, announce) {
    const list = window.PORTFOLIO_DATA.viewerProfiles;
    const chosen = list.find((p) => p.id === id) || list[0];
    activeProfileId = chosen.id; saveProfileId(chosen.id);
    updateAvatar(chosen); applyOrder(chosen);
    const picker = $('profile-picker'), shell = $('app-shell');
    shell?.classList.remove('hidden');
    document.body.classList.remove('is-intro-active');
    if (picker && !picker.classList.contains('hidden')) {
      picker.classList.add('is-exiting');
      window.setTimeout(() => { picker.classList.add('hidden'); picker.classList.remove('is-visible', 'is-exiting'); }, 420);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.AppMain?.refreshObservers();
    if (announce) {
      const label = chosen.id === 'main' ? 'Main' : chosen.name;
      const subLower = chosen.sub.charAt(0).toLowerCase() + chosen.sub.slice(1);
      showToast(chosen.toastText || `Now watching as ${label} — ${subLower}`);
    }
  }

  const PLAY = () => playTaDum();
  function init() {
    activeProfileId = getSavedProfileId();
    const initial = window.PORTFOLIO_DATA.viewerProfiles.find((p) => p.id === activeProfileId) || window.PORTFOLIO_DATA.viewerProfiles[0];
    updateAvatar(initial); applyOrder(initial);
    [['skip-intro-btn', toPicker], ['splash-play-btn', toPicker], ['picker-quick-play', () => selectProfile('main', true)]].forEach(([id, fn]) => {
      $(id)?.addEventListener('click', () => { PLAY(); fn(); });
    });
    $('profile-avatar-btn')?.addEventListener('click', showPicker);
    const sb = $('sound-toggle-btn');
    sb?.addEventListener('click', () => {
      soundEnabled = !soundEnabled; sb.setAttribute('aria-pressed', String(soundEnabled));
      sb.querySelector('.sound-icon').textContent = soundEnabled ? '🔊' : '🔇';
      sb.querySelector('.sound-label').textContent = soundEnabled ? 'SOUND ON' : 'SOUND OFF';
      if (soundEnabled) PLAY();
    });
    startSplash();
  }

  return { init, replayIntro: startSplash, openProfilePicker: showPicker, getActiveProfileId: () => activeProfileId };
})();
