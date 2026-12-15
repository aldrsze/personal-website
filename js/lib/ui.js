// Tiny render helpers. Pages are plain functions that return HTML strings.
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

export const link = (href, label) => {
  const external = /^https?:\/\//.test(href);
  return `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;
};

export const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;

export const paragraphs = (items) => items.map((p) => `<p>${esc(p)}</p>`).join('');

// items: [{ title, href, meta?, desc?, tags? }]
export const entries = (items) => `<ul class="entries">${items
  .map(
    (i) => `<li><span class="meta">${esc(i.meta)}</span><div>${link(i.href, i.title)}${
      i.desc ? `<p>${esc(i.desc)}</p>` : ''
    }${i.tags?.length ? `<p class="meta">${i.tags.map(esc).join(' · ')}</p>` : ''}</div></li>`,
  )
  .join('')}</ul>`;

// pairs: [[key, value], ...]
export const rows = (pairs) => `<dl class="rows">${pairs
  .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
  .join('')}</dl>`;

export const bullets = (items) => `<ul class="bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
