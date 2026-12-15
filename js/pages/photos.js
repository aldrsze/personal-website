import { esc } from '../lib/ui.js';

// Add real photos as { src: 'assets/photos/one.jpg', alt: '...' }.
// Empty src renders a placeholder box. Images are lazy-loaded.
const photos = Array.from({ length: 6 }, (_, i) => ({ src: '', alt: `photo ${i + 1}` }));

export const render = () => `
  <h1>photos</h1>
  <ul class="photos">
    ${photos
      .map((p) => `<li>${p.src
        ? `<img src="${esc(p.src)}" alt="${esc(p.alt)}" width="400" height="300" loading="lazy" decoding="async">`
        : '<div class="box">[ photo ]</div>'}</li>`)
      .join('')}
  </ul>
`;
