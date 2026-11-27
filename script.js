const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav?.classList.toggle('open', !isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  });
});

// Add exact profile URLs here when available. Empty values keep placeholder
// social links inert so the page never points to an invented profile.
const profileUrls = {
  instagram: '',
  telegram: '',
  tiktok: '',
  facebook: '',
};

document.querySelectorAll('[data-profile]').forEach((link) => {
  const url = profileUrls[link.dataset.profile];
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-label');
  } else {
    link.addEventListener('click', (event) => event.preventDefault());
  }
});
