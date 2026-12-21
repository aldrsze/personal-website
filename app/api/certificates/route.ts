import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

async function uploadCertificateImage(file: File) {
  const supabase = getSupabaseAdmin();
  const fileName = `${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from('certificates')
    .upload(fileName, file, { contentType: file.type });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from('certificates').getPublicUrl(fileName);
  return data.publicUrl;
}

export async function GET() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('certificates')
    .select('id, name, image_url')
    .order('created_at', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  const form = await req.formData();
  const name = String(form.get('name') ?? '').trim();
  const file = form.get('file');

  if (!name || !(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'Name and image are required' }, { status: 400 });
  }

  try {
    const imageUrl = await uploadCertificateImage(file);
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('certificates')
      .insert({ name, image_url: imageUrl })
      .select('id, name, image_url')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const form = await req.formData();
  const id = String(form.get('id') ?? '').trim();
  const name = String(form.get('name') ?? '').trim();
  const file = form.get('file');

  if (!id) {
    return NextResponse.json({ error: 'Certificate id is required' }, { status: 400 });
  }

  const updates: { name?: string; image_url?: string } = {};
  if (name) {
    updates.name = name;
  }

  try {
    if (file instanceof File && file.size > 0) {
      updates.image_url = await uploadCertificateImage(file);
    }

    if (!updates.name && !updates.image_url) {
      return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('certificates')
      .update(updates)
      .eq('id', id)
      .select('id, name, image_url')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  const supabase = getSupabaseAdmin();

  const { error } = await supabase
    .from('certificates')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
