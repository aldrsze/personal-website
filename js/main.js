import { site } from './data/site.js';
import { start, prefetch } from './router.js';
import { initNav, setActive, labelFor } from './nav.js';
import { footer } from './components/footer.js';

document.getElementById('footer').innerHTML = footer();

initNav({ onIntent: prefetch });

start((path, mod) => {
  setActive(path);
  const label = mod.title ?? labelFor(path);
  document.title = path === '/' || !label ? site.name : `${label} — ${site.name}`;
});
