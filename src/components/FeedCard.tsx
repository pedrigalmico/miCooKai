'use client';

import Link from 'next/link';
import Image from 'next/image';

interface Props {
  recipe: {
    id: string;
    spoonacular_id: number;
    title: string;
    image_url: string;
    match_score: number;
    ready_in_minutes?: number;
    cuisine?: string;
  };
}

export default function FeedCard({ recipe }: Props) {
  return (
    <Link href={`/recipe/${recipe.spoonacular_id}`}>
      <div className="rounded-2xl overflow-hidden border border-[#1A1A2E] bg-[#0F0F1E] active:scale-[0.98] transition-transform">
        {/* Image */}
        <div className="relative w-full h-52">
          <Image
            src={recipe.image_url}
            alt={recipe.title}
            fill
            className="object-cover"
            sizes="(max-width: 448px) 100vw, 448px"
          />
          {/* Match badge on image */}
          <div className="absolute top-3 right-3">
            {recipe.match_score === 100 ? (
              <span className="text-xs bg-green-500 text-white px-2.5 py-1 rounded-full font-semibold shadow-md">
                100% match
              </span>
            ) : (
              <span className="text-xs bg-amber-500 text-white px-2.5 py-1 rounded-full font-semibold shadow-md">
                {recipe.match_score}% match
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="px-4 py-3">
          <h2 className="font-semibold text-[#E8E8F0] text-sm mb-2 leading-snug line-clamp-2">
            {recipe.title}
          </h2>
          <div className="flex items-center gap-2">
            {recipe.cuisine && (
              <span className="text-[10px] bg-[#1A1A2E] text-[#555] px-2 py-0.5 rounded-full">
                {recipe.cuisine}
              </span>
            )}
            {recipe.ready_in_minutes && (
              <span className="text-[10px] text-[#555] ml-auto">
                {recipe.ready_in_minutes} min
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
