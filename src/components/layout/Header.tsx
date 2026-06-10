import { useState } from 'react';
import clsx from 'clsx';
import { Menu, Sparkles, X } from 'lucide-react';
import GlowButton from '@/components/ui/GlowButton';
import { navigationLinks } from '@/lib/data';

export default function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = (): void => {
    setIsOpen((current: boolean) => !current);
  };

  const closeMenu = (): void => {
    setIsOpen(false);
  };

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-2xl'>
      <div className='mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
        <a href='#top' onClick={closeMenu} className='group flex items-center gap-3'>
          <span className='flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 shadow-glow-cyan'>
            <Sparkles className='h-5 w-5 text-cyan-200' aria-hidden='true' />
          </span>
          <span className='font-display text-lg font-black tracking-tight text-white'>NovaFlow</span>
        </a>

        <nav className='hidden items-center gap-8 md:flex' aria-label='Primary navigation'>
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className='text-sm font-medium text-slate-300 transition hover:text-white'>
              {link.label}
            </a>
          ))}
        </nav>

        <div className='hidden md:block'>
          <GlowButton href='#waitlist' variant='secondary'>Get early access</GlowButton>
        </div>

        <button
          type='button'
          className='inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white md:hidden'
          aria-label='Toggle navigation menu'
          aria-expanded={isOpen}
          onClick={toggleMenu}
        >
          {isOpen ? <X className='h-5 w-5' aria-hidden='true' /> : <Menu className='h-5 w-5' aria-hidden='true' />}
        </button>
      </div>

      <div className={clsx('overflow-hidden border-t border-white/10 bg-slate-950/90 transition-all duration-300 md:hidden', isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0')}>
        <div className='space-y-2 px-4 pb-5 pt-3'>
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} className='block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/10'>
              {link.label}
            </a>
          ))}
          <GlowButton href='#waitlist' variant='primary' className='mt-3 w-full justify-center'>Join waitlist</GlowButton>
        </div>
      </div>
    </header>
  );
}
