"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const isSubpage = pathname !== "/";

  return (
    <aside className={isSubpage ? "sidebar sidebar-subpage" : "sidebar"}>
      <figure>
        <img src="/assets/profile.jpg" alt="Portrait of Aldrin Jariel" />
        <figcaption>me, 2026</figcaption>
      </figure>

      <h2>photos</h2>
      <hr />
      <div className="photo-grid"></div>
      <Link href="/photos">see more</Link>
    </aside>
  );
}
