# aldrsze — personal website

My personal portfolio featuring projects, academic writing, photos, hardware, certificates, and GitHub activity. Built with Next.js, React, TypeScript, MDX, and custom CSS.

## Run locally

You'll need Node.js and npm.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set up `.env.local` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_PASSWORD` for `/photos` and `/admin`. To create and run a production build:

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
| `/photos` | Responsive photo gallery backed by Supabase |
| `/admin` | Password-protected admin dashboard (photo uploads & management) |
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
public/                  Static assets and certificate images
```

## Updating the site

- Edit the shared introduction, contact links, project listings, and writing listings in `lib/data.ts`.
- Edit individual project and academic-writing pages in their respective `.mdx` files under `app/`.
- Edit other pages in their route's `page.tsx` file.
- Add or replace static files under `public/`; reference them by their path from the site root.
- Adjust design tokens and responsive styles in `app/globals.css`. The active theme is selected with the `data-theme` attribute on `<html>` in `app/layout.tsx` (or via the sidebar theme picker); available themes are `espresso`, `kanagawa`, `everforest`, `rose-pine`, `alabaster`, and `gruvbox`.
