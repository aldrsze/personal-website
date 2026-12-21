type Props = {
  sidebar: React.ReactNode;
  pageNav: React.ReactNode;
  children: React.ReactNode;
};

export default function Shell({ sidebar, pageNav, children }: Props) {
  return (
    <>
      <a className="skip" href="#main">
        skip to content
      </a>
      {sidebar}
      <div className="content">
        <main id="main" tabIndex={-1}>
          {children}
          {pageNav}
        </main>
        <footer id="footer">
          <p>© {new Date().getFullYear()} aldrsze</p>
        </footer>
      </div>
    </>
  );
}
