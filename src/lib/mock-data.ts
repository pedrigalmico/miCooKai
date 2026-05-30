export const MOCK_RECIPES = [
  {
    id: '1',
    spoonacular_id: 716429,
    title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
    image_url: 'https://img.spoonacular.com/recipes/716429-556x370.jpg',
    match_score: 100,
    ready_in_minutes: 45,
    cuisine: 'Italian',
    used_ingredients: [
      { name: 'pasta', amount: 200, unit: 'g' },
      { name: 'garlic', amount: 3, unit: 'cloves' },
      { name: 'cauliflower', amount: 1, unit: 'head' },
    ],
    missed_ingredients: [],
  },
  {
    id: '2',
    spoonacular_id: 715538,
    title: 'Bruschetta Style Pork & Pasta',
    image_url: 'https://img.spoonacular.com/recipes/715538-556x370.jpg',
    match_score: 92,
    ready_in_minutes: 35,
    cuisine: 'Italian',
    used_ingredients: [
      { name: 'pork', amount: 500, unit: 'g' },
      { name: 'pasta', amount: 200, unit: 'g' },
      { name: 'tomatoes', amount: 3, unit: '' },
    ],
    missed_ingredients: [
      { name: 'basil', amount: 5, unit: 'leaves' },
    ],
  },
  {
    id: '3',
    spoonacular_id: 716426,
    title: 'Cauliflower, Brown Rice, and Vegetable Fried Rice',
    image_url: 'https://img.spoonacular.com/recipes/716426-556x370.jpg',
    match_score: 88,
    ready_in_minutes: 30,
    cuisine: 'Asian',
    used_ingredients: [
      { name: 'rice', amount: 2, unit: 'cups' },
      { name: 'cauliflower', amount: 1, unit: 'head' },
      { name: 'soy sauce', amount: 2, unit: 'tbsp' },
    ],
    missed_ingredients: [
      { name: 'sesame oil', amount: 1, unit: 'tbsp' },
    ],
  },
  {
    id: '4',
    spoonacular_id: 715497,
    title: 'Berry Banana Breakfast Smoothie',
    image_url: 'https://img.spoonacular.com/recipes/715497-556x370.jpg',
    match_score: 85,
    ready_in_minutes: 5,
    cuisine: 'American',
    used_ingredients: [
      { name: 'banana', amount: 1, unit: '' },
      { name: 'milk', amount: 1, unit: 'cup' },
    ],
    missed_ingredients: [
      { name: 'blueberries', amount: 100, unit: 'g' },
      { name: 'strawberries', amount: 100, unit: 'g' },
    ],
  },
  {
    id: '5',
    spoonacular_id: 644387,
    title: 'Ginger Chicken with Rice & Vegetables',
    image_url: 'https://img.spoonacular.com/recipes/644387-556x370.jpg',
    match_score: 95,
    ready_in_minutes: 40,
    cuisine: 'Asian',
    used_ingredients: [
      { name: 'chicken breast', amount: 500, unit: 'g' },
      { name: 'rice', amount: 2, unit: 'cups' },
      { name: 'ginger', amount: 1, unit: 'tbsp' },
      { name: 'garlic', amount: 2, unit: 'cloves' },
    ],
    missed_ingredients: [
      { name: 'green onion', amount: 2, unit: '' },
    ],
  },
  {
    id: '6',
    spoonacular_id: 660306,
    title: 'Slow Cooker Beef Stew',
    image_url: 'https://img.spoonacular.com/recipes/660306-556x370.jpg',
    match_score: 78,
    ready_in_minutes: 480,
    cuisine: 'American',
    used_ingredients: [
      { name: 'beef', amount: 700, unit: 'g' },
      { name: 'potatoes', amount: 3, unit: '' },
      { name: 'carrots', amount: 3, unit: '' },
    ],
    missed_ingredients: [
      { name: 'red wine', amount: 1, unit: 'cup' },
      { name: 'thyme', amount: 2, unit: 'sprigs' },
    ],
  },
  {
    id: '7',
    spoonacular_id: 782585,
    title: 'Salmon with Roasted Vegetables',
    image_url: 'https://img.spoonacular.com/recipes/782585-556x370.jpg',
    match_score: 90,
    ready_in_minutes: 25,
    cuisine: 'Mediterranean',
    used_ingredients: [
      { name: 'salmon', amount: 2, unit: 'fillets' },
      { name: 'olive oil', amount: 2, unit: 'tbsp' },
      { name: 'lemon', amount: 1, unit: '' },
    ],
    missed_ingredients: [
      { name: 'asparagus', amount: 200, unit: 'g' },
    ],
  },
];

export const MOCK_PANTRY = [
  { id: 'p1', name: 'Chicken breast', quantity: '1 kg', added_via: 'manual', created_at: '2026-04-08' },
  { id: 'p2', name: 'Rice', quantity: '2 kg', added_via: 'manual', created_at: '2026-04-08' },
  { id: 'p3', name: 'Pasta', quantity: '500g', added_via: 'voice', created_at: '2026-04-07' },
  { id: 'p4', name: 'Garlic', quantity: '1 bulb', added_via: 'manual', created_at: '2026-04-07' },
  { id: 'p5', name: 'Olive oil', quantity: '500ml', added_via: 'photo', created_at: '2026-04-06' },
  { id: 'p6', name: 'Eggs', quantity: '12', expires_at: '2026-04-15', added_via: 'manual', created_at: '2026-04-06' },
  { id: 'p7', name: 'Tomatoes', quantity: '6', expires_at: '2026-04-10', added_via: 'photo', created_at: '2026-04-05' },
  { id: 'p8', name: 'Cauliflower', quantity: '1 head', expires_at: '2026-04-11', added_via: 'voice', created_at: '2026-04-05' },
  { id: 'p9', name: 'Salmon', quantity: '400g', expires_at: '2026-04-09', added_via: 'manual', created_at: '2026-04-04' },
  { id: 'p10', name: 'Banana', quantity: '5', added_via: 'manual', created_at: '2026-04-04' },
  { id: 'p11', name: 'Milk', quantity: '1L', expires_at: '2026-04-12', added_via: 'manual', created_at: '2026-04-03' },
  { id: 'p12', name: 'Soy sauce', quantity: '250ml', added_via: 'photo', created_at: '2026-04-03' },
];

export const MOCK_RECIPE_DETAIL = {
  id: 716429,
  title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
  image: 'https://img.spoonacular.com/recipes/716429-556x370.jpg',
  readyInMinutes: 45,
  servings: 2,
  cuisines: ['Italian'],
  analyzedInstructions: [
    {
      steps: [
        { number: 1, step: 'Bring a large pot of salted water to a boil. Cook the pasta according to package directions until al dente.' },
        { number: 2, step: 'Meanwhile, heat olive oil in a large skillet over medium heat. Add breadcrumbs and toast until golden, about 3-4 minutes. Remove and set aside.' },
        { number: 3, step: 'In the same skillet, add more olive oil. Sauté garlic and scallions for 1 minute until fragrant.' },
        { number: 4, step: 'Add cauliflower florets and cook for 5-7 minutes until tender and slightly charred.' },
        { number: 5, step: 'Drain the pasta, reserving 1/2 cup of pasta water. Add pasta to the skillet with the cauliflower.' },
        { number: 6, step: 'Toss everything together, adding pasta water as needed for moisture. Season with salt, pepper, and red pepper flakes.' },
        { number: 7, step: 'Serve topped with toasted breadcrumbs and freshly grated Parmesan cheese.' },
      ],
    },
  ],
};
