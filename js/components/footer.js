import { site } from '../data/site.js';
import { esc, link } from '../lib/ui.js';

export const footer = () => `
  <p>${site.links.map((l) => link(l.href, l.label)).join(' · ')}</p>
  <p>${esc(site.name)} // ${new Date().getFullYear()}</p>`;
