'use client';

import { useRef, useState } from 'react';

interface Props {
  onIngredients: (ingredients: string[]) => void;
}

export default function PhotoInput({ onIngredients }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const form = new FormData();
    form.append('photo', file);

    try {
      const res = await fetch('/api/photo', { method: 'POST', body: form });
      const { ingredients } = await res.json();
      if (ingredients?.length) onIngredients(ingredients);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1A1A2E] bg-[#0F0F1E] text-sm font-medium text-[#E8E8F0] transition-colors disabled:opacity-50"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        {loading ? 'Scanning...' : 'Scan photo'}
      </button>
    </>
  );
}
