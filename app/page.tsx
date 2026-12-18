import Link from 'next/link';
import GitHubGraph from '@/components/GitHubGraph';
import { site, projects, writings } from '@/lib/data';

function EntryList({ items }: { items: typeof projects | typeof writings }) {
  return (
    <ul className="entries">
      {items.map((item) => {
        const external = /^https?:\/\//.test(item.href);
        return (
          <li key={item.title}>
            <span className="meta">{item.meta}</span>
            <div>
              {external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              ) : (
                <Link href={item.href}>{item.title}</Link>
              )}
              {item.desc && <p>{item.desc}</p>}
              {'tags' in item && item.tags?.length ? (
                <p className="meta">{item.tags.join(' · ')}</p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function HomePage() {
  return (
    <>
      {site.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <section>
        <h2>selected projects</h2>
        <EntryList items={projects.slice(0, 3)} />
      </section>
      <section>
        <h2>latest academic writings</h2>
        <EntryList items={writings.slice(0, 3)} />
      </section>
      <section>
        <h2>github activity</h2>
        <GitHubGraph />
        <p className="meta">
          <Link href="/git-wrapped-2026">git wrapped 2026</Link>
        </p>
      </section>
    </>
  );
}
