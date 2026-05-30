import { NextRequest, NextResponse } from 'next/server';
import { MOCK_PANTRY } from '@/lib/mock-data';

// In-memory store for demo mode (when Firebase isn't configured)
let mockItems = [...MOCK_PANTRY];
let mockIdCounter = 100;

function isFirebaseConfigured(): boolean {
  return !!(
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY &&
    !process.env.FIREBASE_PRIVATE_KEY.includes('your_private_key')
  );
}

// GET all pantry items
export async function GET() {
  if (isFirebaseConfigured()) {
    const { getAdminDb } = await import('@/lib/firebase-admin');
    const db = getAdminDb();
    const snapshot = await db
      .collection('pantry_items')
      .orderBy('created_at', 'desc')
      .get();

    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json(items);
  }

  // Demo mode
  return NextResponse.json(mockItems);
}

// POST a new pantry item
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, quantity, expires_at, added_via = 'manual', user_id } = body;

  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  if (isFirebaseConfigured()) {
    const { getAdminDb } = await import('@/lib/firebase-admin');
    const db = getAdminDb();
    const docRef = await db.collection('pantry_items').add({
      name,
      quantity: quantity || null,
      expires_at: expires_at || null,
      added_via,
      user_id: user_id || null,
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ id: docRef.id, name, quantity, added_via });
  }

  // Demo mode
  const newItem = {
    id: `mock_${mockIdCounter++}`,
    name,
    quantity: quantity || undefined,
    expires_at: expires_at || undefined,
    added_via,
    created_at: new Date().toISOString(),
  };
  mockItems = [newItem, ...mockItems];
  return NextResponse.json(newItem);
}

// DELETE a pantry item
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }

  if (isFirebaseConfigured()) {
    const { getAdminDb } = await import('@/lib/firebase-admin');
    const db = getAdminDb();
    await db.collection('pantry_items').doc(id).delete();
    return NextResponse.json({ deleted: id });
  }

  // Demo mode
  mockItems = mockItems.filter((i) => i.id !== id);
  return NextResponse.json({ deleted: id });
}
