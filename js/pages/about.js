import { paragraphs, rows, section, list } from '../lib/ui.js';

export const render = () => `
  <h1>about</h1>
  ${paragraphs([
    "Hello! I'm Aldrin. Nice to meet you! :D",
    "You're currently visiting my personal website. I build and update it as a simple home for my projects, academic writings, and notes.",
  ])}
  ${section('education', paragraphs([
    'I am currently a sophomore student studying BS Information Technology at Quezon City University.',
  ]))}
  ${section('focus', paragraphs([
    "I'm a software developer working on full-stack web applications and software systems. My focus is on practical software, clean architecture, and local-first computing.",
  ]))}
  ${section('things i like', list([
    'programming',
    'vim motions',
    'arch linux & dotfiles',
    'local-first software',
  ]))}
  ${section('background', rows([
    ['location', 'Metro Manila, Philippines'],
    ['education', 'Quezon City University, BSIT'],
  ]))}
`;
