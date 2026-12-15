import { routes, notFound } from './routes.js';

const main = document.getElementById('main');
let token = 0;
let first = true;

// Hash routing (#/projects) needs no server config and works on any static host.
export function currentPath() {
  const path = location.hash.replace(/^#/, '') || '/';
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

// Warm a page's module before it is clicked. Browsers dedupe repeat imports.
export function prefetch(path) {
  routes[path]?.().catch(() => {});
}

async function render(onRoute) {
  const path = currentPath();
  const id = ++token;

  let mod;
  try {
    mod = await (routes[path] ?? notFound)();
  } catch {
    if (id !== token) return;
    main.innerHTML = '<p>couldn\'t load this page. <a href="">reload</a></p>';
    return;
  }
  if (id !== token) return; // a newer navigation won the race

  main.innerHTML = mod.render();
  mod.mount?.(main);
  onRoute(path, mod);

  window.scrollTo(0, 0);
  if (!first) main.focus({ preventScroll: true });
  first = false;
}

export function start(onRoute) {
  addEventListener('hashchange', () => render(onRoute));
  render(onRoute);
}
