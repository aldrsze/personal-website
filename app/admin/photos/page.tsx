'use client';

import { useCallback, useEffect, useState } from 'react';
import { type Photo, deletePhoto, listPhotos, uploadPhotos } from '@/lib/photos-client';

export default function AdminPhotos() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [selectedCount, setSelectedCount] = useState(0);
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
    if (ok) {
      form.reset();
      setSelectedCount(0);
    }
  }

  return (
    <>
      <h1>photos</h1>

      <form
        onSubmit={upload}
        style={{
          border: '1px dashed var(--rule)',
          padding: '1rem',
          borderRadius: '4px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <label className="field" style={{ margin: 0 }}>
          <span>select images</span>
          <input
            name="file"
            type="file"
            accept="image/*"
            multiple
            required
            onChange={(e) => setSelectedCount(e.target.files?.length ?? 0)}
          />
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button className="btn" disabled={busy}>
            {busy ? 'uploading…' : 'upload'}
          </button>
          {selectedCount > 0 && (
            <span className="meta">{selectedCount} selected</span>
          )}
        </div>
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      <h2>gallery {photos ? `(${photos.length})` : ''}</h2>
      {!photos ? (
        !error && <p className="meta">loading…</p>
      ) : photos.length === 0 ? (
        <div className="box">no photos yet</div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.5rem',
          }}
        >
          {photos.map((photo) => (
            <div
              key={photo.id}
              style={{
                border: '1px solid var(--rule)',
                borderRadius: '4px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <img
                src={photo.url}
                alt=""
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <button
                className="btn"
                disabled={busy}
                onClick={() => run(() => deletePhoto(photo.id))}
                style={{
                  width: '100%',
                  borderRadius: 0,
                  borderTop: '1px solid var(--rule)',
                }}
              >
                delete
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
