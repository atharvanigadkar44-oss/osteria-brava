import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RESTAURANT } from '../data/restaurant';
import { MagneticButton } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Visit', href: '#visit' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 h-14 transition-colors duration-300 md:h-20 ${
          scrolled || mobileOpen
            ? 'border-b border-[rgba(245,235,221,0.14)] bg-[#0F0B08]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="font-display text-2xl tracking-tight text-[#F5EBDD] whitespace-nowrap shrink-0"
          >
            {RESTAURANT.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[16px] font-medium text-[#C9B8A3] transition-colors duration-200 hover:text-[#F5EBDD] hover:underline hover:underline-offset-6 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center shrink-0 md:flex">
            <MagneticButton
              href="#reservations"
              className="bg-[#C8913B] text-[#0F0B08] hover:bg-[#d7a14a]"
            >
              Reserve a table
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 items-center gap-2 rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E]/90 px-4 text-[15px] font-medium text-[#F5EBDD] whitespace-nowrap shrink-0 md:hidden"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0F0B08] px-6 pt-28 pb-28 md:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col gap-6">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-4xl text-[#F5EBDD] transition-colors hover:text-[#C8913B]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#reservations"
                onClick={() => setMobileOpen(false)}
                className="font-display text-4xl text-[#C8913B]"
              >
                Reserve a table
              </a>
            </nav>

            <div className="border-t border-[rgba(245,235,221,0.14)] pt-6 text-[15px] text-[#C9B8A3]">
              <p className="text-[#F5EBDD]">{RESTAURANT.address}</p>
              <p className="mt-1">{RESTAURANT.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08]/95 px-4 pt-2 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href="#reservations"
          onClick={() => setMobileOpen(false)}
          className="flex h-10 w-full items-center justify-center rounded-[16px] bg-[#C8913B] text-[15px] font-medium text-[#0F0B08]"
        >
          Reserve a table
        </a>
      </div>
    </>
  );
};
