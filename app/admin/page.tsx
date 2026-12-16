import Link from 'next/link';
import { ADMIN_PAGES } from '@/lib/admin-pages';

export default function AdminHome() {
  return (
    <>
      <h1>admin</h1>
      <p>Pick a section to manage.</p>
      <h2>sections</h2>
      <ul className="plain">
        {ADMIN_PAGES.slice(1).map(({ href, label }) => (
          <li key={href}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
    </>
  );
}
