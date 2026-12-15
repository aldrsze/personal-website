import { link } from '../lib/ui.js';

export const render = () => `
  <h1>certificates</h1>
  <ul class="plain">
    <li>${link('public/certs/python-essentials-1.png', 'Python Essentials 1')}</li>
    <li>${link('public/certs/java-basic.png', 'Java (Basic)')}</li>
    <li>${link('public/certs/ai-ready-asean.png', 'AI Ready ASEAN Programme')}</li>
    <li>${link('public/certs/apollo-2026.png', "Apollo 2026: Blueprint of Insights, IT Let's Launch!")}</li>
  </ul>
`;
