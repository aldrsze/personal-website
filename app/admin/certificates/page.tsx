'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  type Certificate,
  deleteCertificate,
  listCertificates,
  updateCertificate,
  uploadCertificate,
} from '@/lib/certificates-client';

export default function AdminCertificates() {
  const [certs, setCerts] = useState<Certificate[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setCerts(await listCertificates());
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

  async function addCert(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const file = data.get('file');
    if (!name || !(file instanceof File) || file.size === 0) return;

    const ok = await run(() => uploadCertificate(name, file));
    if (ok) {
      form.reset();
    }
  }

  async function saveCert(e: React.FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const picked = data.get('file');
    const file = picked instanceof File && picked.size > 0 ? picked : null;
    if (!name && !file) return;

    const ok = await run(() => updateCertificate(id, name, file));
    if (ok) {
      const fileInput = form.elements.namedItem('file') as HTMLInputElement | null;
      if (fileInput) {
        fileInput.value = '';
      }
    }
  }

  return (
    <>
      <h1>certificates</h1>

      <form
        onSubmit={addCert}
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
          <span>certificate name</span>
          <input name="name" type="text" required />
        </label>
        <label className="field" style={{ margin: 0 }}>
          <span>select image</span>
          <input name="file" type="file" accept="image/*" required />
        </label>
        <div>
          <button className="btn" disabled={busy}>
            {busy ? 'uploading…' : 'add certificate'}
          </button>
        </div>
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      <h2>existing certificates {certs ? `(${certs.length})` : ''}</h2>
      {!certs ? (
        !error && <p className="meta">loading…</p>
      ) : certs.length === 0 ? (
        <div className="box">no certificates yet</div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.75rem',
          }}
        >
          {certs.map((cert) => (
            <form
              key={`${cert.id}-${cert.name}`}
              onSubmit={(e) => saveCert(e, cert.id)}
              style={{
                border: '1px solid var(--rule)',
                borderRadius: '4px',
                padding: '0.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <img
                src={cert.image_url}
                alt={cert.name}
                style={{
                  width: '100%',
                  maxHeight: '14rem',
                  objectFit: 'contain',
                  background: 'var(--bg)',
                  borderRadius: '2px',
                }}
              />
              <label className="field" style={{ margin: 0 }}>
                <span>name</span>
                <input name="name" type="text" defaultValue={cert.name} required />
              </label>
              <label className="field" style={{ margin: 0 }}>
                <span>replace image (optional)</span>
                <input name="file" type="file" accept="image/*" />
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn" type="submit" disabled={busy}>
                  save
                </button>
                <button
                  className="btn"
                  type="button"
                  disabled={busy}
                  onClick={() => run(() => deleteCertificate(cert.id))}
                >
                  delete
                </button>
              </div>
            </form>
          ))}
        </div>
      )}
    </>
  );
}
