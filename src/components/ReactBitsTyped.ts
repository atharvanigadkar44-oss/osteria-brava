import type { CSSProperties, ComponentType, ForwardRefExoticComponent, RefAttributes } from 'react';
import RotatingTextRaw from './RotatingText.jsx';
import HoloCardRaw from './HoloCard.jsx';
import CircularCarouselRaw from './CircularCarousel.jsx';

export interface RotatingTextHandle {
  next: () => void;
  previous: () => void;
  jumpTo: (index: number) => void;
  reset: () => void;
}

export interface RotatingTextProps {
  texts: string[];
  effect?: 'slide' | 'flip' | 'blur' | 'scale' | 'drop';
  direction?: 'up' | 'down';
  highlight?: boolean;
  highlightColor?: string;
  rotationInterval?: number;
  blur?: number;
  staggerDuration?: number;
  staggerFrom?: 'first' | 'last' | 'center' | 'random' | number;
  splitBy?: 'characters' | 'words' | 'lines' | string;
  loop?: boolean;
  auto?: boolean;
  pauseOnHover?: boolean;
  initial?: Record<string, unknown>;
  animate?: Record<string, unknown>;
  exit?: Record<string, unknown>;
  transition?: Record<string, unknown>;
  animatePresenceMode?: 'wait' | 'sync';
  animatePresenceInitial?: boolean;
  onNext?: (index: number) => void;
  mainClassName?: string;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
  style?: CSSProperties;
}

export interface HoloCardProps {
  image?: string;
  backImage?: string;
  alt?: string;
  preset?: 'bursts' | 'stars' | 'shards' | 'cosmos' | 'rainbow' | 'swirl' | 'glitter' | 'gold';
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  foilColor?: string;
  width?: number;
  radius?: number;
  tiltMax?: number;
  hoverScale?: number;
  idle?: boolean;
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
}

export interface CircularCarouselItem {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
}

export interface CircularCarouselProps {
  items?: CircularCarouselItem[];
  preset?: 'cylinder' | 'orbit' | 'wheel' | 'panorama';
  intro?: 'assemble' | 'rise' | 'spin' | 'none';
  cardWidth?: number;
  aspectRatio?: number;
  gap?: number;
  curve?: number;
  tilt?: number;
  perspective?: number;
  autoplay?: 'drift' | 'step' | 'off';
  speed?: number;
  interval?: number;
  direction?: 'left' | 'right';
  draggable?: boolean;
  momentum?: number;
  snap?: boolean;
  pauseOnHover?: boolean;
  focusOnClick?: boolean;
  parallax?: number;
  stretch?: number;
  depthFade?: number;
  fadeColor?: string;
  innerShade?: number;
  cornerRadius?: number;
  captions?: boolean;
  onChange?: (index: number) => void;
  onItemClick?: (item: CircularCarouselItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

export const RotatingText = RotatingTextRaw as unknown as ForwardRefExoticComponent<
  RotatingTextProps & RefAttributes<RotatingTextHandle>
>;

export const HoloCard = HoloCardRaw as unknown as ComponentType<HoloCardProps>;

export const CircularCarousel =
  CircularCarouselRaw as unknown as ComponentType<CircularCarouselProps>;
