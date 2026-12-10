// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.site-header .nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Fade cards in as they scroll into view (skipped when reduced motion is on)
(() => {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...document.querySelectorAll('.card,.door,.case,.steps li,.post-item,.stat,.service,.price-strip,.faq details')]
    .filter(el => el.getBoundingClientRect().top > window.innerHeight);
  if (!items.length) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      setTimeout(() => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 900);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el, i) => {
    el.classList.add('rv');
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el);
  });
})();
