// app/links/page.tsx
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export const revalidate = 3600 // refresh hourly

export default async function LinksPage() {
  const res = await fetch(
    'https://raw.githubusercontent.com/aldrsze/links/main/README.md'
  )
  const source = await res.text()
  // react-markdown parses to JSX without eval, so it runs on Workers.
  return <ReactMarkdown remarkPlugins={[remarkGfm]}>{source}</ReactMarkdown>
}
