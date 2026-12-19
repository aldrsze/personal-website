'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { projects, writings } from '@/lib/data';

const topPages = [
  { href: '/', label: 'home' },
  { href: '/academic-writings', label: 'academic writings' },
  { href: '/projects', label: 'projects' },
  { href: '/photos', label: 'photos' },
  { href: '/git-wrapped-2026', label: 'git wrapped 2026' },
  { href: '/tech-stack', label: 'tech stack' },
  { href: '/hardware', label: 'hardware' },
  { href: '/certificates', label: 'certificates' },
  { href: '/links', label: 'links' },
  { href: '/contact', label: 'contact' },
];

function getNeighbors(pathname: string) {
  if (pathname.startsWith('/projects/')) {
    const i = projects.findIndex((p) => p.href === pathname);
    const prev = i > 0 ? { href: projects[i - 1].href, label: projects[i - 1].title } : { href: '/projects', label: 'projects' };
    const next = i >= 0 && i < projects.length - 1 ? { href: projects[i + 1].href, label: projects[i + 1].title } : null;
    return { prev, next };
  }

  if (pathname.startsWith('/academic-writings/')) {
    const i = writings.findIndex((w) => w.href === pathname);
    const prev = i > 0 ? { href: writings[i - 1].href, label: writings[i - 1].title } : { href: '/academic-writings', label: 'academic writings' };
    const next = i >= 0 && i < writings.length - 1 ? { href: writings[i + 1].href, label: writings[i + 1].title } : null;
    return { prev, next };
  }

  const i = topPages.findIndex((p) => p.href === pathname);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? topPages[i - 1] : null,
    next: i < topPages.length - 1 ? topPages[i + 1] : null,
  };
}

export default function PageNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { prev, next } = getNeighbors(pathname);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft' && prev) router.push(prev.href);
      if (e.key === 'ArrowRight' && next) router.push(next.href);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, router]);

  if (!prev && !next) return null;

  return (
    <nav className="page-nav" aria-label="page navigation">
      <div>{prev ? <Link href={prev.href}>← {prev.label}</Link> : null}</div>
      <div>{next ? <Link href={next.href}>{next.label} →</Link> : null}</div>
    </nav>
  );
}
