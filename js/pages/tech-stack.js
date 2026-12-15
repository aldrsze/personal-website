import { rows } from '../lib/ui.js';

export const render = () => `
  <h1>tech stack</h1>
  ${rows([
    ['languages', '[ item, item, item ]'],
    ['frontend', '[ item, item, item ]'],
    ['backend', '[ item, item, item ]'],
    ['databases', '[ item, item, item ]'],
    ['tools', '[ item, item, item ]'],
    ['os / editor', '[ item, item ]'],
  ])}
`;
