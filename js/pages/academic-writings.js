import { writings } from '../data/writings.js';
import { entries } from '../lib/ui.js';

export const render = () => `
  <h1>academic writings</h1>
  ${entries(writings)}
`;
