import Link from "next/link";
import GitHubGraph from "@/components/GitHubGraph";

export default function HomePage() {
  return (
    <>
      <p>Welcome to my website :)</p>
      <p>
        I&apos;m a sophomore BSIT student at{" "}
        <a
          href="https://qcu.edu.ph/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Quezon City University
        </a> and a software
        developer in Metro Manila, focusing on practical software, clean
        architecture, and local-first computing.
      </p>

      <ul>
        <li>
          <Link href="/academic-writings">academic writings</Link>
        </li>
        <li>
          <Link href="/projects">projects</Link>
        </li>
        <li>
          <Link href="/photos">photos</Link>
        </li>
        <li>
          <Link href="/now">now</Link>
        </li>
        <li>
          <Link href="/about">about</Link>
        </li>
      </ul>

      <h2>github activity</h2>
      <hr />
      <GitHubGraph />

      <h2>latest academic writings</h2>
      <hr />
      <div className="post-row">
        <Link href="/academic-writings/be-pragmatic">
          Be Pragmatic: How Andy Hunt and Dave Thomas Manage Software Projects
        </Link>
        <span className="post-date">2026</span>
      </div>
      <div className="post-row">
        <Link href="/academic-writings/git-version-control">
          Git: How Version Control Changed the Way People Build Software
        </Link>
        <span className="post-date">2026</span>
      </div>
      <div className="post-row">
        <Link href="/academic-writings/the-buck-stops-here">
          The Buck Stops Here
        </Link>
        <span className="post-date">2026</span>
      </div>
      <div className="post-row">
        <Link href="/academic-writings/think-first-perfect-later">
          Think First, Perfect Later: The Story of Bryl Lim
        </Link>
        <span className="post-date">2026</span>
      </div>
    </>
  );
}
