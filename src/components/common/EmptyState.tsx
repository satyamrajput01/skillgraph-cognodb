// src/components/common/EmptyState.tsx
import React from 'react';
import { Database, PlusCircle } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title = 'No Graph Data Available',
  message = 'Seed the CognoDB database to populate and explore the career graph.',
  actionText,
  onAction,
  icon,
  className = ''
}: EmptyStateProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#111111] p-10 text-center backdrop-blur-sm ${className}`}
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50">
        {icon || <Database className="h-7 w-7 text-[#c5a059]" />}
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-xs text-white/50 leading-relaxed">
        {message}
      </p>

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#c5a059] px-4 py-2 text-xs font-semibold text-black hover:bg-[#d4b26f] transition-all shadow-sm"
        >
          <PlusCircle className="h-4 w-4" />
          {actionText}
        </button>
      )}
    </div>
  );
}

