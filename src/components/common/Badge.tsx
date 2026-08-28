// src/components/common/Badge.tsx
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info' | 'purple' | 'cyan' | 'rose' | 'amber' | 'gold';
  size?: 'sm' | 'md';
  className?: string;
  id?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  id
}: BadgeProps) {
  const variantStyles = {
    default: 'bg-white/5 text-white/70 border-white/10',
    gold: 'bg-[#c5a059]/10 text-[#c5a059] border-[#c5a059]/30',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    warning: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/25',
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
    cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    rose: 'bg-rose-500/10 text-rose-300 border-rose-500/25',
    amber: 'bg-amber-500/10 text-amber-300 border-amber-500/25'
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-medium'
  };

  return (
    <span
      id={id}
      className={`inline-flex items-center gap-1.5 rounded-md border tracking-wide whitespace-nowrap ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}

