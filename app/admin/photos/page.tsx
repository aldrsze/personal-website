'use client';

import { useCallback, useEffect, useState } from 'react';
import { type Photo, deletePhoto, listPhotos, uploadPhotos } from '@/lib/photos-client';

export default function AdminPhotos() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setPhotos(await listPhotos());
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
      await load();
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const ok = await run(() => uploadPhotos(data.getAll('file') as File[]));
    if (ok) form.reset();
  }

  return (
    <>
      <h1>photos</h1>

      <form onSubmit={upload}>
        <label className="field">
          <span>image</span>
          <input name="file" type="file" accept="image/*" multiple required />
        </label>
        <button className="btn" disabled={busy}>{busy ? 'working…' : 'upload'}</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      <h2>gallery</h2>
      {!photos ? (
        !error && <p className="meta">loading…</p>
      ) : photos.length === 0 ? (
        <div className="box">no photos yet</div>
      ) : (
        <ul className="photos">
          {photos.map((photo) => (
            <li key={photo.id}>
              <img src={photo.url} alt="" />
              <div className="photo-actions">
                <button className="btn" disabled={busy} onClick={() => run(() => deletePhoto(photo.id))}>
                  delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
