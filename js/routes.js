// path -> lazy page module. A page's code is only downloaded when it is visited
// (or when the user hovers its nav link). To add a page: nav link in index.html,
// a line here, and a module in js/pages/.
export const routes = {
  '/': () => import('./pages/home.js'),
  '/academic-writings': () => import('./pages/academic-writings.js'),
  '/projects': () => import('./pages/projects.js'),
  '/photos': () => import('./pages/photos.js'),
  '/now': () => import('./pages/now.js'),
  '/git-wrapped-2026': () => import('./pages/git-wrapped-2026.js'),
  '/about': () => import('./pages/about.js'),
  '/tech-stack': () => import('./pages/tech-stack.js'),
  '/hardware': () => import('./pages/hardware.js'),
  '/certificates': () => import('./pages/certificates.js'),
  '/contact': () => import('./pages/contact.js'),
};

export const notFound = () => import('./pages/not-found.js');
