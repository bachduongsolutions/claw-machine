// Cute Bears site: scroll reveal, count-up, trailer autoplay, menu close. No tracking, no cookies.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // reveal on scroll
  const targets = document.querySelectorAll('.reveal, .plush-wall');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => io.observe(el));
  } else targets.forEach((el) => el.classList.add('in'));

  // count up "108"
  document.querySelectorAll('.count').forEach((el) => {
    const to = +el.dataset.to; if (reduce) return;
    const run = () => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = v; if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    el.textContent = '0';
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: .6 }).observe(el);
  });

  // trailer: play (muted) while visible, pause when scrolled away
  const video = document.querySelector('.video video');
  if (video && !reduce) {
    new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { video.preload = 'auto'; video.play().catch(() => {}); } else video.pause();
    }, { threshold: .5 }).observe(video);
  }

  // close the mobile menu after picking a link
  const toggle = document.getElementById('nav-toggle');
  document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => { if (toggle) toggle.checked = false; }));
})();
