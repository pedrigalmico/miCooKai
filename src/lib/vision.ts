import OpenAI from 'openai';

const client = new OpenAI();

export async function extractIngredientsFromPhoto(
  base64Image: string,
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp' = 'image/jpeg'
): Promise<string[]> {
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:${mediaType};base64,${base64Image}`,
              detail: 'low',
            },
          },
          {
            type: 'text',
            text: 'List every food ingredient or item you can see in this image. Return ONLY a JSON array of ingredient name strings, nothing else. Example: ["chicken thighs", "garlic", "lemon", "dill"]',
          },
        ],
      },
    ],
  });

  const text = response.choices[0]?.message?.content || '[]';

  try {
    return JSON.parse(text);
  } catch {
    // Try to extract JSON array from response text
    const match = text.match(/\[.*\]/s);
    if (match) {
      try { return JSON.parse(match[0]); } catch { /* fall through */ }
    }
    return [];
  }
}
