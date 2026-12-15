import { rows, section } from '../lib/ui.js';

export const title = 'git wrapped 2026';

export const render = () => `
  <h1>git wrapped 2026</h1>
  ${rows([
    ['commits', '[ n ]'],
    ['repositories', '[ n ]'],
    ['top language', '[ language ]'],
    ['longest streak', '[ n days ]'],
  ])}
  ${section('activity', '<div class="box">[ contribution graph ]</div>')}
`;
