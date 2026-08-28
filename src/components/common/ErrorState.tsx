// src/components/common/ErrorState.tsx
import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  className?: string;
}

export function ErrorState({
  title = 'Graph Database Unavailable',
  message = "SkillGraph couldn't connect to its graph database. Please verify backend connectivity or try again.",
  onRetry,
  isRetrying = false,
  className = ''
}: ErrorStateProps) {
  return (
    <div
      className={`rounded-2xl border border-rose-500/20 bg-[#141010] p-8 text-center backdrop-blur-sm ${className}`}
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-xs text-white/50 leading-relaxed">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#c5a059] px-4 py-2 text-xs font-semibold text-black hover:bg-[#d4b26f] disabled:opacity-50 transition-all shadow-sm"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRetrying ? 'animate-spin' : ''}`} />
          {isRetrying ? 'Reconnecting...' : 'Retry Connection'}
        </button>
      )}
    </div>
  );
}

