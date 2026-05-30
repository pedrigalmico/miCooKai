import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const audio = formData.get('audio') as Blob;

  if (!audio) {
    return NextResponse.json({ error: 'No audio provided' }, { status: 400 });
  }

  const buffer = Buffer.from(await audio.arrayBuffer());

  // Send to Deepgram STT
  const res = await fetch('https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true', {
    method: 'POST',
    headers: {
      Authorization: `Token ${process.env.DEEPGRAM_API_KEY}`,
      'Content-Type': 'audio/webm',
    },
    body: buffer,
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Deepgram error' }, { status: 500 });
  }

  const data = await res.json();
  const transcript =
    data.results?.channels?.[0]?.alternatives?.[0]?.transcript || '';

  return NextResponse.json({ transcript });
}
