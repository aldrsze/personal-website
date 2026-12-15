import { entries } from '../lib/ui.js';

const certificates = [
  { title: '[ certificate name ]', href: '#/certificates', meta: '[ year ]', desc: '[ issuer ]' },
  { title: '[ certificate name ]', href: '#/certificates', meta: '[ year ]', desc: '[ issuer ]' },
  { title: '[ certificate name ]', href: '#/certificates', meta: '[ year ]', desc: '[ issuer ]' },
];

export const render = () => `
  <h1>certificates</h1>
  ${entries(certificates)}
`;
