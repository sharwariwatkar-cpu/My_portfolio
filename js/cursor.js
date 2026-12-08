/* CURSOR.JS — Eased dot + ring cursor (desktop non-touch only) */
(function () {
  if (window.matchMedia('(hover:none)').matches || window.matchMedia('(pointer:coarse)').matches || ('ontouchstart' in window && navigator.maxTouchPoints > 0)) return;
  const dot = document.getElementById('cursor-dot'), ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  document.body.classList.add('has-custom-cursor');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my, raf = 0, on = false;
  const CARD = '.episode-card,.poster-card,.award-card,.top-pick-item,.profile-card,.journey-episode-card';
  const INT = 'a,button,[role="button"],[role="tab"],input,.skill-tile,.cert-card';
  const tick = () => {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
    ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
    raf = window.requestAnimationFrame(tick);
  };
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (!on) { on = true; dot.classList.add('is-active'); ring.classList.add('is-active'); if (!raf) raf = window.requestAnimationFrame(tick); }
    const t = e.target;
    const isCard = !!t?.closest(CARD), isInt = !isCard && !!t?.closest(INT);
    ring.classList.toggle('is-card', isCard); ring.classList.toggle('is-interactive', isInt);
    dot.classList.toggle('is-card', isCard);
  });
  document.addEventListener('mouseleave', () => { dot.classList.remove('is-active'); ring.classList.remove('is-active'); });
  document.addEventListener('mouseenter', () => { if (on) { dot.classList.add('is-active'); ring.classList.add('is-active'); } });
})();
