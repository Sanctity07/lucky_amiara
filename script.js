
const RESUME_URL = "https://drive.google.com/file/d/1NfLRnJjej-_g1UcFhqmBZaDU8cnW739k/view?usp=sharing";

document.querySelectorAll('#resumeLink, #resumeLinkMobile, #resumeLinkHero, #resumeLinkFooter')
  .forEach(el => el.setAttribute('href', RESUME_URL));

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

const setMenuOpen = (isOpen) => {
  mobileNav?.classList.toggle('open', isOpen);
  menuToggle?.classList.toggle('active', isOpen);
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
};

menuToggle?.addEventListener('click', (event) => {
  event.stopPropagation();
  const isOpen = !mobileNav?.classList.contains('open');
  setMenuOpen(isOpen);
});

mobileNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('click', (event) => {
  if (!mobileNav?.contains(event.target) && !menuToggle?.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenuOpen(false);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) {
    setMenuOpen(false);
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();