# aldrsze — personal website

My personal portfolio featuring projects, academic writing, photos, hardware, certificates, and GitHub activity. Built with Next.js, React, TypeScript, MDX, and custom CSS.

## Run locally

You'll need Node.js and npm.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Photos, certificates, and project images are served from `https://cdn-bucket.aldrinjariel.dev/`. To create and run a production build:

```sh
npm run build
npm run start
```

## Site sections

| Route | Content |
| --- | --- |
| `/` | Introduction, selected projects and writing, GitHub activity |
| `/projects` | Project index and individual project pages |
| `/academic-writings` | Writing index and individual papers |
| `/photos` | Responsive photo gallery served from the personal CDN |
| `/git-wrapped-2026` | Git Wrapped |
| `/tech-stack` | Technologies and tools |
| `/hardware` | Hardware |
| `/certificates` | Certificates |
| `/links` | Links |
| `/contact` | Contact links |

The sidebar adapts to mobile and includes a theme picker dropdown; the previous/next page links also support the left and right arrow keys.

## Project structure

```text
app/
  academic-writings/   Writing index and MDX articles
  projects/            Project index and MDX project pages
  */page.tsx           Other route pages
  globals.css          Global styles, layout, and theme tokens
components/             Shared sidebar, page navigation, and GitHub graph
lib/data.ts              Site introduction, links, projects, and writing metadata
public/                  Icons and client-side scripts
```

## Updating the site

- Edit the shared introduction, contact links, project listings, and writing listings in `lib/data.ts`.
- Edit individual project and academic-writing pages in their respective `.mdx` files under `app/`.
- Edit other pages in their route's `page.tsx` file.
- Upload photos, certificates, and project images to the personal CDN, then reference their URL in the page or `.mdx` file.
- Adjust design tokens and responsive styles in `app/globals.css`. The active theme is selected with the `data-theme` attribute on `<html>` in `app/layout.tsx` (or via the sidebar theme picker); available themes are `espresso`, `kanagawa`, `everforest`, `rose-pine`, `alabaster`, and `gruvbox`.
