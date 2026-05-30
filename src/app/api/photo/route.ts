import { NextRequest, NextResponse } from 'next/server';
import { extractIngredientsFromPhoto } from '@/lib/vision';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('photo') as File;

  if (!file) {
    return NextResponse.json({ error: 'No photo provided' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString('base64');

  const mediaType = file.type as 'image/jpeg' | 'image/png' | 'image/webp';
  const ingredients = await extractIngredientsFromPhoto(base64, mediaType);

  return NextResponse.json({ ingredients });
}
