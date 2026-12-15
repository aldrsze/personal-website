// path -> lazy page module. A page's code is only downloaded when it is visited
// (or when the user hovers its nav link). To add a page: nav link in index.html,
// a line here, and a module in js/pages/.
export const routes = {
  '/': () => import('./pages/home.js'),
  '/academic-writings': () => import('./pages/academic-writings.js'),
  '/academic-writings/be-pragmatic': () => import('./pages/academic-writings/be-pragmatic.js'),
  '/academic-writings/git-version-control': () => import('./pages/academic-writings/git-version-control.js'),
  '/academic-writings/the-buck-stops-here': () => import('./pages/academic-writings/the-buck-stops-here.js'),
  '/academic-writings/think-first-perfect-later': () => import('./pages/academic-writings/think-first-perfect-later.js'),
  '/projects': () => import('./pages/projects.js'),
  '/projects/evently': () => import('./pages/projects/evently.js'),
  '/projects/vimply': () => import('./pages/projects/vimply.js'),
  '/projects/voicio': () => import('./pages/projects/voicio.js'),
  '/projects/smartstock-ims': () => import('./pages/projects/smartstock-ims.js'),
  '/projects/trakki': () => import('./pages/projects/trakki.js'),
  '/photos': () => import('./pages/photos.js'),
  '/git-wrapped-2026': () => import('./pages/git-wrapped-2026.js'),
  '/about': () => import('./pages/about.js'),
  '/tech-stack': () => import('./pages/tech-stack.js'),
  '/hardware': () => import('./pages/hardware.js'),
  '/certificates': () => import('./pages/certificates.js'),
  '/contact': () => import('./pages/contact.js'),
};

export const notFound = () => import('./pages/not-found.js');
