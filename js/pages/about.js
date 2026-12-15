import { paragraphs, rows, section } from '../lib/ui.js';

export const render = () => `
  <h1>about</h1>
  ${paragraphs(['[ a few sentences about you ]', '[ what you are interested in ]'])}
  ${section('background', rows([
    ['location', '[ city, country ]'],
    ['education', '[ school, program ]'],
    ['work', '[ role, place ]'],
  ]))}
`;
