import type { CSSProperties } from 'react';

/** Stagger helper: returns the CSS custom property read by reveal animations. */
export const stagger = (index: number, step = 80): CSSProperties =>
  ({ '--d': `${index * step}ms` } as CSSProperties);
