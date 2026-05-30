'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

interface ExtendedIngredient {
  name: string;
  amount: number;
  unit: string;
  original: string;
}

interface Step {
  number: number;
  step: string;
}

interface Props {
  recipe: {
    id: number;
    title: string;
    image: string;
    readyInMinutes: number;
    servings: number;
    cuisines: string[];
    summary?: string;
    extendedIngredients?: ExtendedIngredient[];
    analyzedInstructions: {
      steps: Step[];
    }[];
  };
  usedIngredients?: Ingredient[];
  missedIngredients?: Ingredient[];
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

export default function RecipeDetail({ recipe, usedIngredients, missedIngredients }: Props) {
  const [tab, setTab] = useState<'ingredients' | 'instructions'>('ingredients');
  const steps = recipe.analyzedInstructions?.[0]?.steps || [];
  const allIngredients = recipe.extendedIngredients || [];

  return (
    <div className="max-w-md mx-auto min-h-screen">
      {/* Hero image */}
      <div className="relative w-full h-64">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          className="object-cover"
          sizes="(max-width: 448px) 100vw, 448px"
          priority
        />
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* Title */}
        <div>
          <h1 className="text-xl font-bold text-[#E8E8F0] leading-tight">
            {recipe.title}
          </h1>
          <div className="flex items-center gap-3 mt-2 text-sm text-[#555]">
            <span>{recipe.readyInMinutes} min</span>
            <span>·</span>
            <span>{recipe.servings} servings</span>
            {recipe.cuisines?.[0] && (
              <>
                <span>·</span>
                <span>{recipe.cuisines[0]}</span>
              </>
            )}
          </div>
        </div>

        {/* Summary */}
        {recipe.summary && (
          <p className="text-sm text-[#888] leading-relaxed">
            {stripHtml(recipe.summary).slice(0, 250)}...
          </p>
        )}

        {/* You have / Missing tags */}
        {usedIngredients && usedIngredients.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-green-400 mb-2">
              You have ({usedIngredients.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {usedIngredients.map((ing, i) => (
                <span
                  key={i}
                  className="text-xs bg-green-500/10 text-green-400 px-2.5 py-1 rounded-full border border-green-500/20"
                >
                  {ing.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {missedIngredients && missedIngredients.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-amber-400 mb-2">
              Missing ({missedIngredients.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {missedIngredients.map((ing, i) => (
                <span
                  key={i}
                  className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/20"
                >
                  {ing.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Toggle tabs */}
        <div className="flex bg-[#0F0F1E] rounded-xl p-1 border border-[#1A1A2E]">
          <button
            onClick={() => setTab('ingredients')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
              tab === 'ingredients'
                ? 'bg-orange-500 text-white'
                : 'text-[#555]'
            }`}
          >
            Ingredients{allIngredients.length > 0 ? ` (${allIngredients.length})` : ''}
          </button>
          <button
            onClick={() => setTab('instructions')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
              tab === 'instructions'
                ? 'bg-orange-500 text-white'
                : 'text-[#555]'
            }`}
          >
            Instructions{steps.length > 0 ? ` (${steps.length})` : ''}
          </button>
        </div>

        {/* Tab content */}
        {tab === 'ingredients' ? (
          allIngredients.length > 0 ? (
            <ul className="space-y-2">
              {allIngredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 flex-shrink-0" />
                  <span className="text-sm text-[#999]">{ing.original}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#555] text-center py-6">No ingredient data available.</p>
          )
        ) : steps.length > 0 ? (
          <ol className="space-y-3">
            {steps.map((step) => (
              <li key={step.number} className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center mt-0.5">
                  {step.number}
                </span>
                <p className="text-sm text-[#999] leading-relaxed">{step.step}</p>
              </li>
            ))}
          </ol>
        ) : recipe.summary ? (
          <div>
            <p className="text-sm text-[#999] leading-relaxed">
              {stripHtml(recipe.summary)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-[#555] text-center py-6">No instructions available.</p>
        )}
      </div>
    </div>
  );
}
