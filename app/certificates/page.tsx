export default function CertificatesPage() {
  const certs = [
    ['/certs/python-essentials-1.png', 'Python Essentials 1'],
    ['/certs/java-basic.png', 'Java (Basic)'],
    ['/certs/ai-ready-asean.png', 'AI Ready ASEAN Programme'],
    ['/certs/apollo-2026.png', "Apollo 2026: Blueprint of Insights, IT Let's Launch!"],
  ];

  return (
    <>
      <h1>certificates</h1>
      <ul className="plain">
        {certs.map(([href, label]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
