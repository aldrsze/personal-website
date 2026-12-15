import { projects } from '../data/projects.js';
import { entries } from '../lib/ui.js';

export const render = () => `
  <h1>projects</h1>
  ${entries(projects)}
`;
