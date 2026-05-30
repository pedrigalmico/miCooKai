import { NextRequest, NextResponse } from 'next/server';
import { findByIngredients, matchScore } from '@/lib/spoonacular';
import { getAdminDb } from '@/lib/firebase-admin';

export async function GET(req: NextRequest) {
  // Verify cron secret
  const auth = req.headers.get('authorization');
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getAdminDb();

  // Get all pantry items from Firestore
  const pantrySnapshot = await db.collection('pantry_items').get();

  if (pantrySnapshot.empty) {
    return NextResponse.json({ error: 'No pantry items' }, { status: 400 });
  }

  const ingredients = pantrySnapshot.docs.map((doc) => doc.data().name as string);

  // Pull from Spoonacular
  const recipes = await findByIngredients(ingredients, 20);

  // Filter to 30%+ match (relaxed for smaller pantries)
  const good = recipes.filter((r) => matchScore(r) >= 30);

  // Upsert into Firestore recipe_feed collection
  const batch = db.batch();

  for (const r of good) {
    const ref = db.collection('recipe_feed').doc(String(r.id));
    batch.set(ref, {
      spoonacular_id: r.id,
      title: r.title,
      image_url: r.image,
      match_score: matchScore(r),
      used_ingredients: r.usedIngredients,
      missed_ingredients: r.missedIngredients,
      pulled_at: new Date().toISOString(),
    }, { merge: true });
  }

  await batch.commit();

  return NextResponse.json({ pulled: good.length });
}
