/* MAIN.JS — Boot, Scroll Reveal, Navbar Scroll-Spy & Section Progress Bars */
window.AppMain = (function () {
  let obs = null;
  const TRACKED = ['resume', 'moments', 'skills', 'originals', 'about', 'journey', 'top-picks'];

  function setupReveal() {
    obs?.disconnect();
    const els = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-visible')); return; }
    obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('is-visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach((e) => obs.observe(e));
  }

  function onScroll() {
    const sy = window.scrollY || window.pageYOffset, dh = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('site-navbar')?.classList.toggle('is-scrolled', sy > 30);
    const bar = document.getElementById('global-scroll-progress');
    if (bar && dh > 0) bar.style.width = `${Math.min(100, Math.max(0, (sy / dh) * 100)).toFixed(2)}%`;

    const mid = sy + window.innerHeight * 0.42;
    TRACKED.forEach((id) => {
      const sec = document.getElementById(id), fill = document.querySelector(`.episode-progress-fill[data-progress-for="${id}"]`);
      if (!sec || !fill) return;
      const pct = Math.min(1, Math.max(0, (mid - sec.offsetTop) / Math.max(sec.offsetHeight, 1))) * 100;
      fill.style.width = `${pct.toFixed(1)}%`;
    });

    let active = 'home';
    document.querySelectorAll('main section[data-section-id]').forEach((s) => { if (s.offsetTop <= sy + 150) active = s.dataset.sectionId; });
    if (sy + window.innerHeight >= document.documentElement.scrollHeight - 40) active = 'contact';
    document.querySelectorAll('.nav-link').forEach((a) => a.classList.toggle('is-active', a.dataset.navTarget === active));
  }

  const refreshObservers = () => { setupReveal(); onScroll(); };
  function boot() {
    window.AppSections?.init(); window.AppHome?.init(); window.AppIntro?.init();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    refreshObservers();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  return { refreshObservers };
})();
