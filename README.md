# personal site

Plain HTML, CSS and JS. No build step, no dependencies, no web fonts.

## run it

ES modules need http, not `file://`:

    python3 -m http.server 8000

then open http://localhost:8000

## structure

    index.html            shell: static sidebar nav, <main>, <footer>
    css/
      tokens.css          colors, fonts, widths (start here to restyle)
      base.css            reset, typography, links
      layout.css          sidebar, phone menu, content column
      components.css      entries, rows, photos, boxes
    js/
      main.js             boot
      router.js           hash router: swaps <main>, no page refresh
      routes.js           path -> lazy page module
      nav.js              active link, phone menu, hover prefetch
      lib/ui.js           small HTML helpers
      components/         shared pieces (footer)
      data/               shared content (site, writings, projects)
      pages/              one module per page
    assets/               images

## content

Everything is placeholder text in [ brackets ]. Edit `js/data/*` for shared
content and `js/pages/*` for page-specific content.

## add a page

1. add a link in the `<nav>` in `index.html` (`href="#/my-page"`)
2. add `'/my-page': () => import('./pages/my-page.js')` to `js/routes.js`
3. create `js/pages/my-page.js` exporting `render()` that returns an HTML string
