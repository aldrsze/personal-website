// app/links/page.tsx
import { MDXRemote } from 'next-mdx-remote/rsc'

export const revalidate = 3600 // refresh hourly

export default async function LinksPage() {
  const res = await fetch(
    'https://raw.githubusercontent.com/aldrsze/links/main/README.md'
  )
  const source = await res.text()
  return <MDXRemote source={source} />
}