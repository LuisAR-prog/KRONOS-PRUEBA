import type { ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface GearRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Mechanical engagement entrance for sections and cards as the user scrolls down.
 * Uses only compositor-safe properties (transform & opacity) with damped hydraulic easing.
 */
export function GearReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: GearRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { x: -24, y: 0 }
      : direction === 'right'
        ? { x: 24, y: 0 }
        : { x: 0, y: 28 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-driven planetary gear emblem divider that rotates smoothly in sync with page scroll.
 */
export function PlanetaryScrollDivider({ label }: { label?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rotateOuter = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rotateInner = useTransform(scrollYProgress, [0, 1], [0, -240]);

  return (
    <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-6 py-4">
      <div className="h-px flex-1 bg-white/[0.08]" />
      <div className="flex items-center gap-3">
        <div className="relative flex h-8 w-8 items-center justify-center">
          <motion.svg
            style={prefersReducedMotion ? undefined : { rotate: rotateOuter }}
            viewBox="0 0 36 36"
            className="h-8 w-8 text-white/25"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="18"
              cy="18"
              r="14"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="1" />
          </motion.svg>
          <motion.svg
            style={prefersReducedMotion ? undefined : { rotate: rotateInner }}
            viewBox="0 0 20 20"
            className="absolute h-4 w-4 text-[#C81E2B]"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="10"
              cy="10"
              r="6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
            <circle cx="10" cy="10" r="2" fill="currentColor" />
          </motion.svg>
        </div>
        {label ? (
          <span className="font-mono text-xs tracking-wider text-[#A1A1AA]">
            {label}
          </span>
        ) : null}
      </div>
      <div className="h-px flex-1 bg-white/[0.08]" />
    </div>
  );
}
