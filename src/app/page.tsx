import FeedCard from '@/components/FeedCard';
import { MOCK_RECIPES } from '@/lib/mock-data';

export const dynamic = 'force-dynamic';

export default async function FeedPage() {
  let recipes: Record<string, unknown>[] = [];

  try {
    const { getAdminDb } = await import('@/lib/firebase-admin');
    const snapshot = await getAdminDb()
      .collection('recipe_feed')
      .orderBy('match_score', 'desc')
      .orderBy('pulled_at', 'desc')
      .get();

    recipes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch {
    // Firebase not configured — use mock data
    recipes = MOCK_RECIPES;
  }

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-[#0A0A12]/90 backdrop-blur-sm pt-12 pb-4 flex items-end justify-between border-b border-[#1A1A2E] mb-4 z-40">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#E8E8F0]">miCooKai</h1>
          <p className="text-xs text-[#555] mt-0.5">
            {recipes.length} recipes ready to cook
          </p>
        </div>
        <span className="text-[10px] bg-green-500/10 text-green-400 px-2 py-1 rounded-full font-medium">
          Fresh pull
        </span>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {recipes.map((recipe) => (
          <FeedCard
            key={recipe.id as string}
            recipe={{
              id: recipe.id as string,
              spoonacular_id: recipe.spoonacular_id as number,
              title: recipe.title as string,
              image_url: recipe.image_url as string,
              match_score: recipe.match_score as number,
              ready_in_minutes: recipe.ready_in_minutes as number | undefined,
              cuisine: recipe.cuisine as string | undefined,
            }}
          />
        ))}
      </div>
    </main>
  );
}
