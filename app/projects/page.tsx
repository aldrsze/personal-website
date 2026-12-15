import Link from 'next/link';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <>
      <h1>projects</h1>
      <ul className="entries">
        {projects.map((p) => {
          const external = /^https?:\/\//.test(p.href);
          return (
            <li key={p.title}>
              <span className="meta">{p.meta}</span>
              <div>
                {external ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  <Link href={p.href}>{p.title}</Link>
                )}
                <p>{p.desc}</p>
                {p.tags?.length ? <p className="meta">{p.tags.join(' · ')}</p> : null}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
