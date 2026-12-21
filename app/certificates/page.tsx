import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function CertificatesPage() {
  const { data: certs } = await supabase
    .from('certificates')
    .select('id, name, image_url')
    .order('created_at', { ascending: true });

  if (!certs || certs.length === 0) {
    return (
      <>
        <h1>certificates</h1>
        <p>I don&apos;t have any certificates yet :)</p>
      </>
    );
  }

  return (
    <>
      <h1>certificates</h1>
      <ul className="plain">
        {certs.map((cert) => (
          <li key={cert.id}>
            <a href={cert.image_url}>{cert.name}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
