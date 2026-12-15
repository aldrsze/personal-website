import { rows, link } from '../lib/ui.js';

export const render = () => `
  <h1>hardware</h1>
  ${rows([
    ['operating systems', 'Arch Linux, Windows'],
    ['dotfiles', link('https://github.com/aldrsze/dotfiles', 'aldrsze/dotfiles')],
    ['editing workflow', 'Vim motions (proficient)'],
    ['laptop', 'Dell Latitude 3400 (Intel Core i3 8th Gen, 8GB RAM)'],
    ['desktop pc', 'AMD A8-7680, 12GB RAM'],
    ['monitor', 'Nvision N2410'],
    ['keyboard', 'AULA F3261'],
  ])}
`;
