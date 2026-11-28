import React, { useEffect, useRef, useState } from 'react';
import { CircularCarousel, RotatingText } from './ReactBitsTyped';
import { MENU_CATEGORIES, MenuCategoryId } from '../data/restaurant';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('mains');
  const [isMobile, setIsMobile] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const currentIndex = Math.max(
    0,
    MENU_CATEGORIES.findIndex((cat) => cat.id === activeCategory)
  );
  const current = MENU_CATEGORIES[currentIndex] ?? MENU_CATEGORIES[1];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % MENU_CATEGORIES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = MENU_CATEGORIES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    const nextCat = MENU_CATEGORIES[nextIndex];
    setActiveCategory(nextCat.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] py-[72px] md:py-[104px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              La Carta · Evening Service
            </p>
            <h2
              id="menu-heading"
              className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-[0.1em] text-[#F5EBDD]"
            >
              <span>Dishes made to be</span>
              <span className="basis-full md:basis-auto rotating-word-wrap">
                <RotatingText
                  texts={['shared', 'remembered', 'savored', 'revisited']}
                  effect="blur"
                  staggerFrom="first"
                  staggerDuration={0.025}
                  rotationInterval={2800}
                  pauseOnHover
                  mainClassName="text-[#C8913B]"
                />
              </span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.65] text-[#C9B8A3] md:text-[18px] md:leading-[1.6]">
              Explore each course on the rotating cellar ring or read the complete evening menu below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex w-full flex-wrap gap-1.5 rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] p-1.5 md:w-auto md:flex-nowrap"
          >
            {MENU_CATEGORIES.map((category, idx) => {
              const selected = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${category.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveCategory(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-[44px] flex-1 rounded-[12px] px-4 py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer md:flex-none ${
                    selected
                      ? 'bg-[#C8913B] text-[#0F0B08]'
                      : 'text-[#C9B8A3] hover:text-[#F5EBDD]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 max-w-[60ch] text-[16px] text-[#C9B8A3]">{current.note}</p>
      </div>

      <div
        id={`panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="mt-2"
      >
        <div
          style={{
            width: '100%',
            height: isMobile ? '440px' : '560px',
            position: 'relative',
          }}
          className="text-[#F5EBDD]"
        >
          <CircularCarousel
            key={current.id}
            items={current.items}
            preset={current.preset}
            intro="rise"
            autoplay="step"
            interval={3.5}
            pauseOnHover
            captions
            fadeColor="#0F0B08"
            cardWidth={isMobile ? 170 : 240}
            aspectRatio={0.8}
            cornerRadius={16}
          />
        </div>

        <div className="mx-auto mt-10 max-w-[1200px] px-5 md:px-6">
          <div className="min-h-[520px] rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] p-6 sm:p-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[rgba(245,235,221,0.14)] pb-4">
              <h3 className="font-display text-2xl text-[#F5EBDD] sm:text-3xl">
                {current.label} — Complete List
              </h3>
              <span className="text-[15px] text-[#C9B8A3] tabular-nums">
                {current.items.length} seasonal selections
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
              {current.items.map((dish) => (
                <li
                  key={dish.id}
                  className="flex flex-col justify-between border-b border-[rgba(245,235,221,0.1)] pb-5 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-[18px] font-medium text-[#F5EBDD]">
                      {dish.title}
                    </h4>
                    <span className="text-[16px] font-medium text-[#C8913B] tabular-nums shrink-0">
                      {dish.price}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-[60ch] text-[15px] leading-[1.55] text-[#C9B8A3]">
                    {dish.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
