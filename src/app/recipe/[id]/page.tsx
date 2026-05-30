import RecipeDetail from '@/components/RecipeDetail';
import Link from 'next/link';
import { MOCK_RECIPES, MOCK_RECIPE_DETAIL } from '@/lib/mock-data';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipePage({ params }: PageProps) {
  const { id } = await params;
  const spoonacularId = parseInt(id, 10);

  let recipe;
  let usedIngredients;
  let missedIngredients;

  // Try Spoonacular API first
  try {
    const { getRecipeDetail } = await import('@/lib/spoonacular');
    recipe = await getRecipeDetail(spoonacularId);
  } catch {
    // Use mock detail data as fallback
    recipe = { ...MOCK_RECIPE_DETAIL, id: spoonacularId };
    // Find matching mock recipe for title/image
    const mockMatch = MOCK_RECIPES.find(r => r.spoonacular_id === spoonacularId);
    if (mockMatch) {
      recipe = {
        ...recipe,
        title: mockMatch.title,
        image: mockMatch.image_url,
        readyInMinutes: mockMatch.ready_in_minutes || 30,
        cuisines: mockMatch.cuisine ? [mockMatch.cuisine] : [],
      };
    }
  }

  // Try Firestore for ingredient match data
  try {
    const { getAdminDb } = await import('@/lib/firebase-admin');
    const doc = await getAdminDb().collection('recipe_feed').doc(String(spoonacularId)).get();
    if (doc.exists) {
      const data = doc.data();
      usedIngredients = data?.used_ingredients;
      missedIngredients = data?.missed_ingredients;
    }
  } catch {
    // Use mock ingredient data
    const mockMatch = MOCK_RECIPES.find(r => r.spoonacular_id === spoonacularId);
    if (mockMatch) {
      usedIngredients = mockMatch.used_ingredients;
      missedIngredients = mockMatch.missed_ingredients;
    }
  }

  return (
    <div className="pb-20">
      <div className="max-w-md mx-auto px-4 pt-12 pb-2">
        <Link href="/" className="text-sm text-[#555] hover:text-[#E8E8F0] transition-colors flex items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </Link>
      </div>
      <RecipeDetail
        recipe={recipe}
        usedIngredients={usedIngredients}
        missedIngredients={missedIngredients}
      />
    </div>
  );
}
