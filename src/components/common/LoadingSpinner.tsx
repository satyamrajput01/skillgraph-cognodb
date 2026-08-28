// src/components/common/LoadingSpinner.tsx
import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullHeight?: boolean;
}

export function LoadingSpinner({
  message = 'Traversing career graph...',
  size = 'md',
  fullHeight = false
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div
      className={`flex flex-col items-center justify-center p-8 text-center ${
        fullHeight ? 'min-h-[50vh]' : ''
      }`}
    >
      <div className="relative">
        <Loader2 className={`${sizeClasses[size]} animate-spin text-[#c5a059]`} />
        <div className="absolute inset-0 blur-sm bg-[#c5a059]/20 -z-10 rounded-full animate-pulse" />
      </div>
      {message && (
        <p className="mt-4 text-xs font-mono tracking-wider text-white/50 animate-pulse">{message}</p>
      )}
    </div>
  );
}

