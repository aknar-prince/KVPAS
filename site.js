/* KVPAS shared scripts — loaded by every page via <script src="site.js"></script>.
   Page-specific behaviour stays in each page's own <script> block. */

// Close the mobile menu when the user taps anywhere outside it.
document.addEventListener('click', (e) => {
  const nav = document.querySelector('.mobile-nav');
  if (!nav || !nav.classList.contains('open')) return;
  if (nav.contains(e.target) || e.target.closest('.menu-toggle')) return;
  nav.classList.remove('open');
});

// Scroll reveal: fades in elements as they enter the viewport.
//   selector  – which elements to watch (default '.reveal')
//   step      – ms of stagger between elements that appear together (0 = no stagger)
//   threshold – how much of an element must be visible before it reveals
function kvpasReveal({ selector = '.reveal', step = 80, threshold = 0.12 } = {}) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        if (step) setTimeout(() => e.target.classList.add('visible'), i * step);
        else e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold });
  document.querySelectorAll(selector).forEach(el => io.observe(el));
}
