import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface LineMaskRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
}

export const LineMaskReveal: React.FC<LineMaskRevealProps> = ({
  lines,
  className = '',
  lineClassName = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden">
          <motion.span
            className={`block ${lineClassName}`}
            initial={reduceMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
            animate={
              isInView
                ? reduceMotion
                  ? { opacity: 1 }
                  : { y: '0%', opacity: 1 }
                : undefined
            }
            transition={{
              duration: reduceMotion ? 0.25 : 0.7,
              delay: reduceMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, reduceMotion]);

  return (
    <div
      ref={ref}
      className="border-t border-[rgba(245,235,221,0.14)] pt-5"
    >
      <div className="font-display text-4xl font-normal text-[#F5EBDD] tabular-nums sm:text-5xl">
        {value}
        <span className="text-[#C8913B]">{suffix}</span>
      </div>
      <p className="mt-2 text-[15px] leading-snug text-[#C9B8A3]">{label}</p>
    </div>
  );
};

interface IngredientMarqueeProps {
  items: string[];
}

export const IngredientMarquee: React.FC<IngredientMarqueeProps> = ({ items }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-8 gap-y-4 px-6">
        {items.map((item) => (
          <span
            key={item}
            className="font-display text-2xl tracking-tight text-[#F5EBDD] sm:text-3xl"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="marquee-container overflow-hidden select-none"
      aria-label="Signature ingredients"
    >
      <div className="marquee-track items-center gap-12 pr-12">
        {[...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-12 font-display text-3xl tracking-tight text-[#F5EBDD] whitespace-nowrap sm:text-5xl"
          >
            <span>{item}</span>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#C8913B]"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [canMagnet, setCanMagnet] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const update = () => setCanMagnet(mq.matches && !reduceMotion);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.18, y: relY * 0.22 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const sharedClass = `inline-flex h-[48px] md:h-[52px] items-center justify-center rounded-[16px] px-7 text-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C8913B] ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.4 }}
      className="inline-block w-full sm:w-auto"
    >
      {href ? (
        <a href={href} onClick={onClick} aria-label={ariaLabel} className={`${sharedClass} w-full sm:w-auto`}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} aria-label={ariaLabel} className={`${sharedClass} w-full sm:w-auto cursor-pointer`}>
          {children}
        </button>
      )}
    </motion.div>
  );
};
