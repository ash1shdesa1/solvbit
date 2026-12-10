// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.site-header .nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
