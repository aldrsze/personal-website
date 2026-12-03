"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "home" },
  { href: "/academic-writings", label: "academic writings" },
  { href: "/projects", label: "projects" },
  { href: "/photos", label: "photos" },
  { href: "/now", label: "now" },
  { href: "/git-wrapped-2026", label: "git wrapped 2026" },
  { href: "/about", label: "about" },
  { href: "/tech-stack", label: "tech stack" },
  { href: "/hardware", label: "hardware" },
  { href: "/certificates", label: "certificates" },
  { href: "/contact", label: "contact" },
];

function getPageLabel(pathname: string): string | null {
  if (pathname === "/") return null;
  if (pathname.startsWith("/academic-writings")) return "academic writings";
  const match = NAV_ITEMS.find((item) => item.href === pathname);
  return match ? match.label : null;
}

export default function Header() {
  const pathname = usePathname();
  const pageLabel = getPageLabel(pathname);

  return (
    <header>
      <h1>
        {pageLabel ? (
          <>
            {pageLabel} // <Link href="/">aldrinjariel.dev</Link>
          </>
        ) : (
          "aldrinjariel.dev"
        )}
      </h1>
      <nav>
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? "active" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
