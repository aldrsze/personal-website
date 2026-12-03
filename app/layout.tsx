import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import GitHubContrib from "@/components/GitHubContrib";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aldrin Jariel",
  icons: { icon: "/assets/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <aside className="sidebar">
            <figure>
              <img src="/assets/profile.jpg" alt="Portrait of Aldrin Jariel" />
              <figcaption>me, 2026</figcaption>
            </figure>

            <h2>github activity</h2>
            <hr />
            <GitHubContrib />

            <h2>photos</h2>
            <hr />
            <div className="photo-grid">
              <img src="/assets/profile.jpg" alt="Photo 1" />
              <img src="/assets/profile.jpg" alt="Photo 2" />
              <img src="/assets/profile.jpg" alt="Photo 3" />
              <img src="/assets/profile.jpg" alt="Photo 4" />
            </div>
            <Link href="/photos">see more</Link>
          </aside>

          <main>
            <Header />
            <hr />
            {children}
          </main>

          <footer className="site-footer">
            <hr />
            <p>
              <a
                href="https://github.com/aldrsze"
                target="_blank"
                rel="noopener noreferrer"
              >
                github
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/aldrsze/dotfiles"
                target="_blank"
                rel="noopener noreferrer"
              >
                dotfiles
              </a>{" "}
              ·{" "}
              <a
                href="https://www.linkedin.com/in/jariel-aldrin-miguel-a-786771411"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/aldrsze?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                repositories
              </a>{" "}
              ·{" "}
              <a
                href="https://www.instagram.com/aldrsze/"
                target="_blank"
                rel="noopener noreferrer"
              >
                instagram
              </a>{" "}
              ·{" "}
              <a
                href="https://www.facebook.com/Aldrinxzz/"
                target="_blank"
                rel="noopener noreferrer"
              >
                facebook
              </a>
            </p>
            <small>
              <Link href="/">aldrinjariel.dev</Link> // 2026
            </small>
          </footer>
        </div>
      </body>
    </html>
  );
}
