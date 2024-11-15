// Animation utilities and constants for consistent motion design

export const transitions = {
  fast: 'transition-all duration-150 ease-out',
  normal: 'transition-all duration-200 ease-out',
  slow: 'transition-all duration-300 ease-out',
  spring: 'transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
} as const;

export const hoverEffects = {
  lift: 'hover:-translate-y-1 hover:shadow-lg',
  scale: 'hover:scale-[1.02]',
  glow: 'hover:shadow-md hover:shadow-blue-500/20',
  highlight: 'hover:bg-gray-50 dark:hover:bg-gray-800',
} as const;

export const focusRings = {
  default: 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
  inset: 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset',
  subtle: 'focus:outline-none focus:ring-1 focus:ring-blue-400',
} as const;

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.2 },
};

export const slideUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 },
};

export const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// CSS keyframe animation classes
export const keyframes = {
  pulse: 'animate-pulse',
  spin: 'animate-spin',
  bounce: 'animate-bounce',
  fadeIn: 'animate-fadeIn',
  slideIn: 'animate-slideIn',
} as const;

// Combine multiple animation utilities
export function combineAnimations(...classes: string[]): string {
  return classes.filter(Boolean).join(' ');
}

// Get staggered delay for list items
export function getStaggerDelay(index: number, baseDelay: number = 50): string {
  return `${index * baseDelay}ms`;
}

// Animation presets for common components
export const componentAnimations = {
  card: combineAnimations(transitions.normal, hoverEffects.lift),
  button: combineAnimations(transitions.fast, 'active:scale-95'),
  listItem: combineAnimations(transitions.fast, hoverEffects.highlight),
  modal: combineAnimations(transitions.slow),
  tooltip: combineAnimations(transitions.fast),
} as const;