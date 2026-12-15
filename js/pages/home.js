import { site } from '../data/site.js';
import { writings } from '../data/writings.js';
import { projects } from '../data/projects.js';
import { esc, paragraphs, section, entries, rows, bullets } from '../lib/ui.js';

export const render = () => `
  <div class="hero">
    ${site.portrait
      ? `<img src="${esc(site.portrait)}" alt="portrait" width="104" height="104" decoding="async">`
      : '<div class="portrait" role="img" aria-label="portrait placeholder"></div>'}
    <div>
      <h1>${esc(site.name)}</h1>
      ${paragraphs(site.intro)}
    </div>
  </div>
  ${section('education', paragraphs([
    'I am currently a sophomore student studying BS Information Technology at Quezon City University.',
  ]))}
  ${section('focus', paragraphs([
    "I'm a software developer working on full-stack web applications and software systems. My focus is on practical software, clean architecture, and local-first computing.",
  ]))}
  ${section('things i like', bullets([
    'programming',
    'vim motions',
    'arch linux & dotfiles',
    'local-first software',
  ]))}
  ${section('background', rows([
    ['location', 'Metro Manila, Philippines'],
    ['education', 'Quezon City University, BSIT'],
  ]))}
  ${section('selected projects', entries(projects.slice(0, 3)))}
  ${section('latest academic writings', entries(writings.slice(0, 3)))}
  ${section('github activity', '<div class="box">[ activity graph ]</div>')}
`;
