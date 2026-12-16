'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ADMIN_PAGES } from '@/lib/admin-pages';

type Status = 'checking' | 'out' | 'in';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>('checking');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then((res) => setStatus(res.ok ? 'in' : 'out'))
      .catch(() => setStatus('out'));
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get('password');
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) setStatus('in');
      else setError(res.status === 401 ? 'wrong password' : `login failed (${res.status})`);
    } catch {
      setError('network error');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setOpen(false);
    setStatus('out');
  }

  if (status === 'checking') return <div className="gate meta">loading…</div>;

  if (status === 'out') {
    return (
      <main className="gate">
        <div style={{ position: 'relative', width: '100%', maxWidth: '20rem' }}>
          <form className="modal" onSubmit={login} aria-labelledby="login-title">
            <h1 id="login-title">admin</h1>
            <label className="field">
              <span>password</span>
              <input name="password" type="password" autoComplete="current-password" required autoFocus />
            </label>
            <button className="btn btn-block" disabled={busy}>
              {busy ? 'checking…' : 'log in'}
            </button>
            {error && <p className="error" role="alert">{error}</p>}
          </form>
          <Link
            href="/"
            className="meta"
            style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '0.75rem',
              padding: '0.5rem 0.75rem',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
            }}
          >
            ← go back to website
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <a className="skip" href="#main">skip to content</a>
      <header className={open ? 'sidebar nav-open' : 'sidebar'}>
        <div className="bar">
          <button
            type="button"
            className="menu"
            aria-label="menu"
            aria-expanded={open}
            aria-controls="admin-nav"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <line className="l1" x1="4" y1="6" x2="20" y2="6" />
              <line className="l2" x1="4" y1="12" x2="20" y2="12" />
              <line className="l3" x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
          <Link className="brand" href="/admin">aldrsze / admin</Link>
        </div>
        <nav className="nav" id="admin-nav">
          <ul>
            {ADMIN_PAGES.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            <li><Link href="/" target="_blank" rel="noopener noreferrer">view site</Link></li>
          </ul>
          <button type="button" className="logout" onClick={logout}>log out</button>
        </nav>
      </header>
      <div className="content">
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>
          <p>© {new Date().getFullYear()} aldrsze</p>
        </footer>
      </div>
    </>
  );
}
