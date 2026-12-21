const CDN = 'https://cdn-bucket.aldrinjariel.dev/certs/';

const certs = [
  ['python-essentials-1.png', 'Python Essentials 1'],
  ['QCU-apollo-2026.png', "QCU - Apollo 2026: Blueprint of Insights, IT Let's Launch!"],
  ['java-basic.png', 'HackerRank - Java Basic'],
  ['ai-ready-asean.png', 'Hour of Code: AI Ready Asean'],
];

export default function CertificatesPage() {
  const items = [];
  for (let i = 0; i < certs.length; i++) {
    const href = CDN + certs[i][0];
    items.push(
      <li key={href}>
        <a href={href}>{certs[i][1]}</a>
      </li>
    );
  }

  return (
    <>
      <h1>certificates</h1>
      <ul className="plain">{items}</ul>
    </>
  );
}
