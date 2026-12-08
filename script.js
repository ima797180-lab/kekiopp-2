const pages = [...document.querySelectorAll('.page')];
const tabButtons = [...document.querySelectorAll('[data-tab]')];
function showTab(name) {
  pages.forEach(page => page.classList.toggle('active', page.id === name));
  tabButtons.forEach(button => button.classList.toggle('active', button.dataset.tab === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  observeReveals();
}
tabButtons.forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  if (button.dataset.tab) showTab(button.dataset.tab);
}));

let revealObserver;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  const visiblePage = document.querySelector('.page.active');
  if (!visiblePage) return;
  const items = visiblePage.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) { items.forEach(item => item.classList.add('visible')); return; }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item, index) => { item.style.transitionDelay = `${Math.min(index * 65, 260)}ms`; revealObserver.observe(item); });
}

// Subtle 3D tilt on pointer devices; touch devices keep cards calm and responsive.
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canHover) {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(850px) rotateX(${y * -7}deg) rotateY(${x * 8}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.art').forEach(art => art.addEventListener('click', () => {
  lightboxImage.src = art.dataset.image;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });
document.getElementById('year').textContent = new Date().getFullYear();
observeReveals();
