import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function PhotosPage() {
  const { data: photos } = await supabase
    .from('photos')
    .select('id, url')
    .order('sort_order', { ascending: true });

  if (!photos || photos.length === 0) {
    return (
      <>
        <h1>photos</h1>
        <p>I don&apos;t have any photos yet :)</p>
      </>
    );
  }

  return (
    <>
      <h1>photos</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', alignItems: 'center' }}>
        {photos.map((photo) => (
          <figure key={photo.id} style={{ margin: 0 }}>
            <img
              src={photo.url}
              alt="Photo"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </figure>
        ))}
      </div>
    </>
  );
}
