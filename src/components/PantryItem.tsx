'use client';

interface Props {
  item: {
    id: string;
    name: string;
    quantity?: string;
    expires_at?: string;
    added_via?: string;
  };
  onDelete: (id: string) => void;
}

export default function PantryItem({ item, onDelete }: Props) {
  const isExpiringSoon = item.expires_at &&
    new Date(item.expires_at).getTime() - Date.now() < 3 * 24 * 60 * 60 * 1000;

  return (
    <div className="flex items-center justify-between py-3 px-4 bg-[#0F0F1E] rounded-xl border border-[#1A1A2E]">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-[#E8E8F0] truncate">{item.name}</h3>
          {item.added_via && (
            <span className="text-[10px] bg-[#1A1A2E] text-[#555] px-1.5 py-0.5 rounded">
              {item.added_via}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          {item.quantity && (
            <span className="text-xs text-[#555]">{item.quantity}</span>
          )}
          {item.expires_at && (
            <span className={`text-xs ${isExpiringSoon ? 'text-red-400 font-medium' : 'text-[#555]'}`}>
              exp {new Date(item.expires_at).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(item.id)}
        className="ml-3 text-[#333] hover:text-red-400 transition-colors p-1"
        aria-label="Delete item"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
