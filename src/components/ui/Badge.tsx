import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'teal' | 'mint' | 'navy' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'mint', className }: BadgeProps) {
  const variants = {
    mint: 'bg-[#DDECE7] text-[#0B253A] border border-[#C4DDD5]',
    teal: 'bg-[#087F8C]/10 text-[#066670] border border-[#087F8C]/20',
    navy: 'bg-[#0B253A] text-white border border-[#0B253A]',
    outline: 'bg-white text-[#334155] border border-slate-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium tracking-tight',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
