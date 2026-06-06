/* ─── Chapter ─────────────────────────────────────────────────────────────── */
export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  mood: string;
}

/* ─── Story Content ───────────────────────────────────────────────────────── */
export interface FilmStat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export interface IndustryPhoto {
  src: string;
  alt: string;
  caption: string;
  year?: string;
}

export interface NewspaperArticle {
  src: string;
  alt: string;
  headline: string;
}

export interface TravelLocation {
  name: string;
  country: string;
  lat: number;
  lng: number;
}

export interface PRFilm {
  title: string;
  stars: string;
  days: string;
  poster: string;
  director?: string;
}

export interface ShootingFilm {
  title: string;
  poster: string;
  stars: string;
  location: string;
}

export interface Publication {
  role: string;
  name: string;
  period: string;
  detail?: string;
  featured?: boolean;
}

export interface DubbingFilm {
  title: string;
  poster: string;
  stars: string;
  from: string;
  to: string;
}

/* ─── Animation ───────────────────────────────────────────────────────────── */
export type AnimationDirection = "up" | "down" | "left" | "right";
export type EasingPreset = "cinematic" | "gentle" | "snappy" | "bounce";

/* ─── React Bits Props ────────────────────────────────────────────────────── */
export interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "chars";
  direction?: "top" | "bottom";
  className?: string;
  onAnimationComplete?: () => void;
}

export interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: AnimationDirection;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export interface CountUpProps {
  from?: number;
  to: number;
  separator?: string;
  direction?: "up" | "down";
  duration?: number;
  delay?: number;
  className?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export interface TrueFocusProps {
  sentence: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  className?: string;
}
