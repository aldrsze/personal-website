import { site } from '@/lib/data';

export default function ContactPage() {
  return (
    <>
      <h1>contact</h1>
      <p>Reach me through any of the links below.</p>
      <ul className="plain">
        {site.links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
