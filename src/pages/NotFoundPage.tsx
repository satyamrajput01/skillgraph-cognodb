// src/pages/NotFoundPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Network, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4 animate-in fade-in duration-300">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]">
        <Network className="h-8 w-8" />
      </div>
      <h1 className="font-serif text-3xl font-bold text-white">404 - Node Not Found</h1>
      <p className="text-xs text-white/50 max-w-sm">
        The requested path does not exist in the SkillGraph knowledge navigation tree.
      </p>
      <button
        onClick={() => navigate('/')}
        className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c5a059] hover:bg-[#d4b26f] text-xs font-semibold text-black transition-colors shadow-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to Dashboard
      </button>
    </div>
  );
}

