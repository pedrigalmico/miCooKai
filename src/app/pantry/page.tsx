'use client';

import { useState, useEffect, useCallback } from 'react';
import PantryItem from '@/components/PantryItem';
import VoiceInput from '@/components/VoiceInput';
import PhotoInput from '@/components/PhotoInput';

interface PantryItemData {
  id: string;
  name: string;
  quantity?: string;
  expires_at?: string;
  added_via?: string;
}

export default function PantryPage() {
  const [items, setItems] = useState<PantryItemData[]>([]);
  const [newItem, setNewItem] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch('/api/pantry');
      const data = await res.json();
      setItems(data);
    } catch {
      // API not ready
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  async function addItem(name: string, addedVia = 'manual') {
    if (!name.trim()) return;

    const res = await fetch('/api/pantry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), added_via: addedVia }),
    });

    if (res.ok) {
      setNewItem('');
      fetchItems();
    }
  }

  async function deleteItem(id: string) {
    await fetch(`/api/pantry?id=${id}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function handleVoiceResult(transcript: string) {
    const ingredients = transcript
      .split(/,|and/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const name of ingredients) {
      addItem(name, 'voice');
    }
  }

  function handlePhotoIngredients(ingredients: string[]) {
    for (const name of ingredients) {
      addItem(name, 'photo');
    }
  }

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-[#0A0A12]/90 backdrop-blur-sm pt-12 pb-4 border-b border-[#1A1A2E] mb-4 z-40">
        <h1 className="text-xl font-bold tracking-tight text-[#E8E8F0]">Pantry</h1>
        <p className="text-xs text-[#555] mt-0.5">
          {items.length} items
        </p>
      </div>

      {/* Add item input */}
      <div className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addItem(newItem)}
            placeholder="Add ingredient..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#1A1A2E] bg-[#0F0F1E] text-sm text-[#E8E8F0] placeholder:text-[#555] focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
          <button
            onClick={() => addItem(newItem)}
            className="px-4 py-2.5 bg-orange-500 text-white text-sm font-medium rounded-xl hover:bg-orange-600 transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {/* Voice + Photo inputs */}
      <div className="flex gap-2 mb-6">
        <VoiceInput onResult={handleVoiceResult} />
        <PhotoInput onIngredients={handlePhotoIngredients} />
      </div>

      {/* Pantry list */}
      {loading ? (
        <div className="py-12 text-center text-sm text-[#555]">Loading pantry...</div>
      ) : items.length > 0 ? (
        <div className="space-y-2">
          {items.map((item) => (
            <PantryItem key={item.id} item={item} onDelete={deleteItem} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 bg-[#0F0F1E] rounded-full flex items-center justify-center mb-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-[#E8E8F0] mb-1">Pantry is empty</h2>
          <p className="text-xs text-[#555] max-w-[200px]">
            Add items manually, by voice, or snap a photo of your fridge.
          </p>
        </div>
      )}
    </main>
  );
}
