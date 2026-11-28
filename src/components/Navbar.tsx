import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RESTAURANT } from '../data/restaurant';
import { MagneticButton } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'visit', label: 'Visit', href: '#visit' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [heroVisible, setHeroVisible] = useState(true);
  const [reservationsVisible, setReservationsVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const heroEl = document.querySelector('[data-hero-section]');
    const resEl = document.getElementById('reservations');
    const footerEl = document.querySelector('footer');

    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHeroVisible(entry.isIntersecting);
        });
      },
      { rootMargin: '-96px 0px 0px 0px', threshold: 0 }
    );

    const hideZonesObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === resEl) {
            setReservationsVisible(entry.isIntersecting);
          } else if (entry.target === footerEl) {
            setFooterVisible(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.05 }
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (resEl) hideZonesObserver.observe(resEl);
    if (footerEl) hideZonesObserver.observe(footerEl);

    return () => {
      sectionObserver.disconnect();
      heroObserver.disconnect();
      hideZonesObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    if (mobileOpen) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => {
        const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        firstFocusable?.focus();
      }, 20);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMobileOpen(false);
          return;
        }
        if (e.key === 'Tab' && drawerRef.current) {
          const focusables = Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const showStickyReserve =
    !mobileOpen && !heroVisible && !reservationsVisible && !footerVisible;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[16px] focus:bg-[#C8913B] focus:px-5 focus:py-3 focus:text-[15px] focus:font-medium focus:text-[#0F0B08]"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 right-0 left-0 z-40 h-[56px] transition-colors duration-300 min-[900px]:h-[80px] ${
          scrolled || mobileOpen
            ? 'border-b border-[rgba(245,235,221,0.14)] bg-[#0F0B08]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-5 min-[900px]:px-6">
          <a
            href="#top"
            className="font-display text-2xl tracking-tight text-[#F5EBDD] whitespace-nowrap shrink-0"
          >
            {RESTAURANT.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 min-[900px]:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  className={`text-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-8 ${
                    active
                      ? 'text-[#F5EBDD] underline decoration-[#C8913B]'
                      : 'text-[#C9B8A3] hover:text-[#F5EBDD] hover:underline'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center shrink-0 min-[900px]:flex">
            <MagneticButton
              href="#reservations"
              className="bg-[#C8913B] text-[#0F0B08] hover:bg-[#d7a14a]"
            >
              Reserve a table
            </MagneticButton>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 items-center gap-2 rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E]/90 px-4 text-[15px] font-medium text-[#F5EBDD] whitespace-nowrap shrink-0 min-[900px]:hidden"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0F0B08] px-6 pt-24 pb-12 min-[900px]:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col gap-5">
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
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex h-12 w-fit items-center rounded-[16px] border border-[rgba(245,235,221,0.2)] px-5 text-[15px] font-medium text-[#C9B8A3] hover:border-[#C8913B] hover:text-[#F5EBDD]"
              >
                Close menu
              </button>
            </nav>

            <div className="border-t border-[rgba(245,235,221,0.14)] pt-6 text-[15px] text-[#C9B8A3]">
              <p className="text-[#F5EBDD]">{RESTAURANT.address}</p>
              <a href={RESTAURANT.phoneHref} className="mt-1 inline-block hover:text-[#C8913B]">
                {RESTAURANT.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        data-testid="mobile-sticky-reserve"
        data-visible={showStickyReserve ? 'true' : 'false'}
        aria-hidden={!showStickyReserve}
        className={`fixed right-0 bottom-0 left-0 z-30 border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08]/95 px-4 pt-2 backdrop-blur-md transition-all duration-200 ease-out md:hidden ${
          showStickyReserve
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)' }}
      >
        <a
          href="#reservations"
          tabIndex={showStickyReserve ? 0 : -1}
          onClick={() => setMobileOpen(false)}
          className="flex h-[48px] w-full items-center justify-center rounded-[16px] bg-[#C8913B] text-[16px] font-medium text-[#0F0B08]"
        >
          Reserve a table
        </a>
      </div>
    </>
  );
};
