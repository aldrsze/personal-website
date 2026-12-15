import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import PageNav from '@/components/PageNav';

export const metadata: Metadata = {
  title: 'aldrsze',
  description:
    'Personal website of Aldrin Jariel — sophomore BSIT student at Quezon City University and software developer in Metro Manila.',
  icons: { icon: '/assets/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="espresso">
      <body>
        <a className="skip" href="#main">
          skip to content
        </a>
        <Sidebar />
        <div className="content">
          <main id="main" tabIndex={-1}>
            {children}
            <PageNav />
          </main>
          <footer id="footer">
            <p>© {new Date().getFullYear()} aldrsze</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
