import type { RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ScrollGlassGlintProps {
  containerRef: RefObject<HTMLElement | null>;
  className?: string;
}

export function ScrollGlassGlint({ containerRef, className = '' }: ScrollGlassGlintProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const glintX = useTransform(scrollYProgress, [0, 1], ['-38%', '38%']);
  const glintOpacity = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0.25, 0.85, 1, 0.85, 0.25]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent ${className}`.trim()}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden ${className}`.trim()}
    >
      {/* Subtle constant glass rim */}
      <div className="absolute inset-x-10 inset-y-0 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      {/* Scroll-reactive traveling specular catch-light */}
      <motion.div
        style={{ x: glintX, opacity: glintOpacity }}
        className="mx-auto h-full w-3/5 bg-gradient-to-r from-transparent via-white/75 to-transparent will-change-transform"
      />
    </div>
  );
}
