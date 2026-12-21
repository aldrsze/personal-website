export type Certificate = {
  id: string;
  name: string;
  image_url: string;
};

async function request(init?: RequestInit) {
  const res = await fetch('/api/certificates', { cache: 'no-store', ...init });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const message = body?.error ?? `request failed (${res.status})`;
    throw new Error(message);
  }
  return res;
}

export async function listCertificates(): Promise<Certificate[]> {
  const res = await request();
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function uploadCertificate(name: string, file: File) {
  const form = new FormData();
  form.append('name', name);
  form.append('file', file);
  await request({ method: 'POST', body: form });
}

export async function updateCertificate(id: string, name: string, file: File | null) {
  const form = new FormData();
  form.append('id', id);
  form.append('name', name);
  if (file) {
    form.append('file', file);
  }
  await request({ method: 'PATCH', body: form });
}

export async function deleteCertificate(id: string) {
  await request({
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });
}
