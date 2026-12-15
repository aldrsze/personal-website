import { link } from '../lib/ui.js';

export const render = () => `
  <h1>git wrapped 2026</h1>
  <p>
    2026 was a busy year of building. I made 431 commits and kept a 16-day
    streak. C# was my most-used language, with PowerShell, Shell, CSS, and
    JavaScript in the mix too. November was my busiest month, and Tuesdays
    were my most active days.
  </p>
  <p>
    <a href="https://git-wrapped.com/2026/aldrsze" target="_blank" rel="noopener">
      <img src="public/wrapped-card/wrapped-card.png" alt="@aldrsze's GitHub Wrapped 2026" width="600">
    </a>
  </p>
  <p>Made with ${link('https://git-wrapped.com', 'Git Wrapped')}.</p>
`;
