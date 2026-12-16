'use client';

import { usePathname } from 'next/navigation';

type Props = {
  sidebar: React.ReactNode;
  pageNav: React.ReactNode;
  children: React.ReactNode;
};

/* public chrome everywhere except /admin, which brings its own */
export default function Shell({ sidebar, pageNav, children }: Props) {
  const pathname = usePathname();

  if (pathname === '/admin' || pathname.startsWith('/admin/')) return <>{children}</>;

  return (
    <>
      <a className="skip" href="#main">
        skip to content
      </a>
      {sidebar}
      <div className="content">
        <main id="main" tabIndex={-1}>
          {children}
          {pageNav}
        </main>
        <footer id="footer">
          <p>© {new Date().getFullYear()} aldrsze</p>
        </footer>
      </div>
    </>
  );
}
