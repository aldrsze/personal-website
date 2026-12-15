const body = document.body;
const sidebar = document.getElementById('sidebar');
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

function setOpen(open) {
  body.classList.toggle('nav-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'close menu' : 'open menu');
}

export function initNav({ onIntent }) {
  menu.addEventListener('click', () => setOpen(!body.classList.contains('nav-open')));

  // any link in the sidebar (including the brand) closes the phone menu
  sidebar.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // start loading a page as soon as the pointer or focus gets near its link
  const intent = (e) => {
    const a = e.target.closest('a');
    if (a) onIntent(a.getAttribute('href').slice(1));
  };
  nav.addEventListener('pointerover', intent);
  nav.addEventListener('focusin', intent);
}

export function setActive(path) {
  for (const a of nav.querySelectorAll('a')) {
    if (a.getAttribute('href') === `#${path}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

export const labelFor = (path) =>
  nav.querySelector(`a[href="#${path}"]`)?.textContent.trim();
