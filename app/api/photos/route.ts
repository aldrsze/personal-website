import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function GET() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('photos')
    .select('id, url')
    .order('sort_order', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  const form = await req.formData();
  const files = form.getAll('file') as File[];
  if (files.length === 0) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  const sortOrder = Number(form.get('sort_order') ?? 0);
  const supabase = getSupabaseAdmin();
  const rows = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const fileName = `${Date.now()}-${i}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(fileName, file, { contentType: file.type });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: urlData } = supabase.storage.from('photos').getPublicUrl(fileName);

    const { data: row, error: dbError } = await supabase
      .from('photos')
      .insert({ url: urlData.publicUrl, sort_order: sortOrder + i })
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    rows.push(row);
  }

  return NextResponse.json(rows);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  const supabase = getSupabaseAdmin();

  const { error } = await supabase
    .from('photos')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
