import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  eyebrow,
  align = 'left',
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-2 text-xs font-semibold uppercase tracking-[0.16em]',
            light ? 'text-[#DDECE7]' : 'text-[#087F8C]'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-heading text-2xl font-bold tracking-tight sm:text-3xl',
          light ? 'text-white' : 'text-[#0B253A]'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-2.5 text-sm leading-relaxed sm:text-base',
            light ? 'text-slate-300' : 'text-[#64748B]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
