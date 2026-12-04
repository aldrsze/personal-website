# personal-website

My personal website: a small home for my projects, academic writings, photos, and notes.

Live at [aldrinjariel.dev](https://aldrinjariel.dev).

## stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- MDX for long-form pages
- GitHub contributions graph from `github-contributions-api.jogruber.de`

## getting started

Requires Node.js 20 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## scripts

```
npm run dev     # start dev server
npm run build   # production build
npm run start   # serve the production build
```

## structure

```
app/
  layout.tsx           root layout: sidebar, header, footer
  page.tsx             home
  globals.css          site styles
  about/               about page
  academic-writings/   writing index and one folder per paper
  certificates/        certificates page
  contact/             contact form (Web3Forms)
  hardware/            hardware page
  now/                 what I'm doing now
  photos/              photo gallery
  projects/            project index and one folder per project
  tech-stack/          tools and technologies
components/
  Header.tsx           nav and page title
  GitHubGraph.tsx      loads the home page contribution graph
public/
  assets/              profile photo, favicon, icons
  certs/               certificate images
  js/github-contrib.js contribution graph script (plain JS)
mdx-components.tsx     shared MDX components
next.config.mjs        MDX setup and page extensions
```

## writing pages

Most content pages are `.mdx`, so they are plain Markdown. To add a new one:

1. Create a folder under `app/` (for example `app/projects/my-project`).
2. Add `page.mdx` with the content.
3. Link to it from the matching index page.

Index pages (`app/projects/page.tsx`, `app/tech-stack/page.tsx`) are `.tsx` because they use lists of links and layout classes.

## contact form

The contact form posts to [Web3Forms](https://web3forms.com). Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` to use your own access key. A fallback key is in `app/contact/page.tsx`.

## deployment

Built for Vercel. Import the repo, then deploy. `npm run build` should pass locally first.
