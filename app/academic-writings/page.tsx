import Link from 'next/link';
import { writings } from '@/lib/data';

export default function AcademicWritingsPage() {
  return (
    <>
      <h1>academic writings</h1>
      <p>
        <small>
          Note: These writings are academic papers written for coursework and reference other
          people&apos;s stories, names, and works for educational purposes only.
        </small>
      </p>
      <ul className="entries">
        {writings.map((w) => (
          <li key={w.title}>
            <span className="meta">{w.meta}</span>
            <div>
              <Link href={w.href}>{w.title}</Link>
              <p>{w.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
