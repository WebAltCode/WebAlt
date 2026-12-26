const toggle = document.querySelector('.nav__toggle');
const links = document.getElementById('nav-links');

const setMenu = (open) => {
  links.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
};

toggle.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));

links.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && links.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav')) setMenu(false);
});
