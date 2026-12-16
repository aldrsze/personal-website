import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import PageNav from '@/components/PageNav';
import Shell from '@/components/Shell';

export const metadata: Metadata = {
  title: 'aldrsze',
  description:
    'Personal website of Aldrin Jariel — sophomore BSIT student at Quezon City University and software developer in Metro Manila.',
  icons: {
    icon: [
      { url: '/assets/icon-dark.svg', type: 'image/svg+xml' },
      { url: '/assets/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/assets/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/assets/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="espresso">
      <body>
        <Shell sidebar={<Sidebar />} pageNav={<PageNav />}>
          {children}
        </Shell>
      </body>
    </html>
  );
}
