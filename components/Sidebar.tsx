'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  ['/', 'home'],
  ['/academic-writings', 'academic writings'],
  ['/projects', 'projects'],
  ['/photos', 'photos'],
  ['/git-wrapped-2026', 'git wrapped 2026'],
  ['/tech-stack', 'tech stack'],
  ['/hardware', 'hardware'],
  ['/certificates', 'certificates'],
  ['/links', 'links'],
  ['/contact', 'contact'],
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className={`sidebar${open ? ' nav-open' : ''}`} id="sidebar">
      <div className="bar">
        <button
          className="menu"
          id="menu"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'close menu' : 'open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <line className="l1" x1="4" y1="6" x2="20" y2="6" />
            <line className="l2" x1="4" y1="12" x2="20" y2="12" />
            <line className="l3" x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          aldrsze
        </Link>
      </div>

      <nav className={`nav${open ? ' open' : ''}`} id="nav" aria-label="primary">
        <ul>
          {links.map(([href, label]) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
