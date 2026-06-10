import { Sparkles } from 'lucide-react';
import { navigationLinks } from '@/lib/data';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='border-t border-white/10 bg-slate-950 px-4 py-10 sm:px-6 lg:px-8'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between'>
        <a href='#top' className='flex items-center gap-3'>
          <span className='flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10'>
            <Sparkles className='h-5 w-5 text-cyan-200' aria-hidden='true' />
          </span>
          <span className='font-display text-base font-bold text-white'>NovaFlow</span>
        </a>

        <nav className='flex flex-wrap gap-5 text-sm text-slate-400' aria-label='Footer navigation'>
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className='transition hover:text-white'>
              {link.label}
            </a>
          ))}
        </nav>

        <p className='text-sm text-slate-500'>© {year} NovaFlow. Built as a fully client-side demo.</p>
      </div>
    </footer>
  );
}
