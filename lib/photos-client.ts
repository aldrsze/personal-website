export type Photo = { id: string; url: string };

async function request(init?: RequestInit) {
  const res = await fetch('/api/photos', { cache: 'no-store', ...init });
  if (!res.ok) throw new Error(`request failed (${res.status})`);
  return res;
}

const json = (method: string, body: object): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export async function listPhotos(): Promise<Photo[]> {
  const data = await (await request()).json();
  return Array.isArray(data) ? data : data.photos;
}

export async function uploadPhotos(files: File[]) {
  const form = new FormData();
  for (const file of files) {
    form.append('file', file);
  }
  await request({ method: 'POST', body: form });
}

export async function deletePhoto(id: string) {
  await request(json('DELETE', { id }));
}
