import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

type GlowButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  icon?: boolean;
  onClick?: () => void;
};

const variantClasses: Record<'primary' | 'secondary' | 'ghost', string> = {
  primary: 'bg-cyan-300 text-slate-950 shadow-glow-cyan hover:bg-white',
  secondary: 'border border-white/15 bg-white/10 text-white hover:border-cyan-300/50 hover:bg-white/15',
  ghost: 'text-slate-200 hover:bg-white/10',
};

export default function GlowButton({ children, href, variant = 'primary', className, icon = true, onClick }: GlowButtonProps) {
  const classes = clsx(
    'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-200/70 focus:ring-offset-2 focus:ring-offset-slate-950',
    variantClasses[variant],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon ? <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' aria-hidden='true' /> : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type='button' onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
