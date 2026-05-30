const BASE = process.env.SPOONACULAR_BASE_URL!;
const KEY = process.env.SPOONACULAR_API_KEY!;

export interface SpoonacularRecipe {
  id: number;
  title: string;
  image: string;
  usedIngredientCount: number;
  missedIngredientCount: number;
  usedIngredients: { name: string; amount: number; unit: string }[];
  missedIngredients: { name: string; amount: number; unit: string }[];
}

export interface ExtendedIngredient {
  name: string;
  amount: number;
  unit: string;
  original: string;
}

export interface RecipeDetail {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  cuisines: string[];
  summary: string;
  extendedIngredients: ExtendedIngredient[];
  analyzedInstructions: {
    steps: { number: number; step: string }[];
  }[];
}

export async function findByIngredients(
  ingredients: string[],
  count = 20
): Promise<SpoonacularRecipe[]> {
  const params = new URLSearchParams({
    apiKey: KEY,
    ingredients: ingredients.join(','),
    number: count.toString(),
    ranking: '1',
    ignorePantry: 'false',
  });

  const res = await fetch(`${BASE}/recipes/findByIngredients?${params}`);
  if (!res.ok) throw new Error(`Spoonacular error: ${res.status}`);
  return res.json();
}

export async function getRecipeDetail(id: number): Promise<RecipeDetail> {
  const params = new URLSearchParams({ apiKey: KEY });
  const res = await fetch(`${BASE}/recipes/${id}/information?${params}`);
  if (!res.ok) throw new Error(`Spoonacular error: ${res.status}`);
  return res.json();
}

export function matchScore(recipe: SpoonacularRecipe): number {
  const total = recipe.usedIngredientCount + recipe.missedIngredientCount;
  if (total === 0) return 0;
  return Math.round((recipe.usedIngredientCount / total) * 100);
}
