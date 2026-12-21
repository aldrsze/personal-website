import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 · aldrsze',
};

export default function NotFound() {
  return (
    <>
      <p className="meta">error 404</p>
      <h1>page not found</h1>
      <p>Nothing lives at this URL. It may have moved, or the link has a typo.</p>
      <p>
        <Link href="/">← back home</Link>
      </p>
    </>
  );
}
