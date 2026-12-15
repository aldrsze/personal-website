import { rows } from '../lib/ui.js';

export const render = () => `
  <h1>hardware</h1>
  ${rows([
    ['laptop', '[ model, specs ]'],
    ['desktop', '[ model, specs ]'],
    ['phone', '[ model ]'],
    ['peripherals', '[ keyboard, mouse, monitor ]'],
  ])}
`;
