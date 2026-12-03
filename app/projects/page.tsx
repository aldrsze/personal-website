import Link from "next/link";

export default function ProjectsPage() {
  return (
    <>
      <h2>ongoing projects</h2>
      <hr />

      <div className="flex flex-col items-start gap-1">
        <Link href="/projects/evently">Evently</Link>
      </div>

      <h2>2026</h2>
      <hr />

      <div className="flex flex-col items-start gap-1">
        <Link href="/projects/vimply">Vimply</Link>
        <Link href="/projects/voicio">Voicio</Link>
        <Link href="/projects/smartstock-ims">SmartStock-IMS</Link>
        <Link href="/projects/trakki">Trakki</Link>
      </div>
    </>
  );
}
