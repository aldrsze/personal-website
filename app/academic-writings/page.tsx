import Link from "next/link";

export default function AcademicWritingsPage() {
  return (
    <>
      <p>
        <small>
          Note: These writings are academic papers written for coursework and
          reference other people&apos;s stories, names, and works for
          educational purposes only.
        </small>
      </p>
      <ul>
        <li>
          <Link href="/academic-writings/be-pragmatic">
            Be Pragmatic: How Andy Hunt and Dave Thomas Manage Software Projects
          </Link>
        </li>
        <li>
          <Link href="/academic-writings/git-version-control">
            Git: How Version Control Changed the Way People Build Software
          </Link>
        </li>
        <li>
          <Link href="/academic-writings/the-buck-stops-here">
            The Buck Stops Here
          </Link>
        </li>
        <li>
          <Link href="/academic-writings/think-first-perfect-later">
            Think First, Perfect Later: The Story of Bryl Lim
          </Link>
        </li>
      </ul>
    </>
  );
}
