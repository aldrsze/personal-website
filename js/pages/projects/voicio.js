import { link } from '../../lib/ui.js';

export const render = () => `
  <h1>Voicio</h1>
  <p>${link('https://voicio.aldrinjariel.dev/', 'https://voicio.aldrinjariel.dev/')}</p>
  <p>Hybrid text-to-speech system combining browser model caching with a stateless FastAPI backend.</p>
`;
