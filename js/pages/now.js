import { bullets } from '../lib/ui.js';

export const render = () => `
  <h1>now</h1>
  <p class="meta">last updated: [ date ]</p>
  ${bullets([
    '[ what you are working on ]',
    '[ what you are learning ]',
    '[ what you are reading ]',
  ])}
`;
