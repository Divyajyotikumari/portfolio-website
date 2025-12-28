// Small, readable helper selectors
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// Mobile nav
const navToggle = $('.nav-toggle');
const navLinks = $('#nav-links');
navToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('show');
  navToggle.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
$$('.nav-link').forEach(l => l.addEventListener('click', () => {
  navLinks.classList.remove('show');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// IntersectionObserver for active nav + reveal
const sections = $$('section[id]');
const navLinkElems = $$('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const navActive = document.querySelector(`.nav-link[href="#${id}"]`);
    if (entry.isIntersecting) {
      navLinkElems.forEach(n => n.classList.remove('active'));
      navActive?.classList.add('active');
      entry.target.classList.add('in-view');
    } else entry.target.classList.remove('in-view');
  });
}, { threshold: 0.5 });
sections.forEach(s => observer.observe(s));

// Project modal
const modal = $('#project-modal');
const modalTitle = $('#modal-title');
const modalDesc = $('#modal-desc');
const modalLink = $('#modal-link');

$$('.view-project').forEach(btn => btn.addEventListener('click', (e) => {
  const card = e.target.closest('.project-card');
  if (!card || !modal) return;
  modalTitle.textContent = card.dataset.title || '';
  modalDesc.textContent = card.dataset.desc || '';
  modalLink.href = card.dataset.link || '#';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));

// clicking card opens modal
$$('.project-card').forEach(card => card.addEventListener('click', (e) => {
  if (!e.target.closest('.view-project')) card.querySelector('.view-project')?.click();
}));

// close modal (click overlay or close button)
modal?.addEventListener('click', (e) => {
  if (e.target === modal || e.target.classList.contains('modal-close')) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
});

// Back to top + navbar scrolled state
const backToTop = $('#back-to-top');
window.addEventListener('scroll', () => {
  backToTop?.classList.toggle('show', window.scrollY > 400);
  $('.navbar')?.classList.toggle('scrolled', window.scrollY > 40);
});
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Contact form
$('#contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  $('#contact-success') ? $('#contact-success').textContent = 'Thank you! Message sent.' : alert('Thank you! Message sent.');
  e.target.reset();
  setTimeout(() => { $('#contact-success') && ($('#contact-success').textContent = ''); }, 4000);
});

