import { site } from '../data/site.js';
import { link } from '../lib/ui.js';

export const render = () => `
  <h1>contact</h1>
  <p>Reach me through any of the links below.</p>
  <ul class="plain">
    ${site.links.map((l) => `<li>${link(l.href, l.label)}</li>`).join('')}
  </ul>
`;
