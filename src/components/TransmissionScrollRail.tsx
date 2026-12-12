import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const GEARS = [
  { code: 'P', target: 'inicio', label: 'Inicio' },
  { code: 'R', target: 'galeria', label: 'Galería' },
  { code: 'N', target: 'servicios', label: 'Servicios' },
  { code: 'D', target: 'uso', label: 'Uso' },
  { code: 'S', target: 'contacto', label: 'Contacto' },
] as const;

export function TransmissionScrollRail() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gearRotate = useTransform(scrollYProgress, [0, 1], [0, 420]);
  const [activeGear, setActiveGear] = useState<string>('P');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.42;
      let current = 'P';
      for (const gear of GEARS) {
        const el = document.getElementById(gear.target);
        if (el && el.offsetTop <= scrollMid) {
          current = gear.code;
        }
      }
      setActiveGear(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Selector de sección tipo palanca automática"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-3 rounded-xl border border-white/[0.08] bg-[#121215]/90 px-2.5 py-4 backdrop-blur-md"
    >
      <motion.svg
        style={prefersReducedMotion ? undefined : { rotate: gearRotate }}
        viewBox="0 0 28 28"
        className="h-6 w-6 text-[#C81E2B]"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="14"
          cy="14"
          r="10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 2.5"
        />
        <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
      </motion.svg>

      <div className="h-3 w-px bg-white/10" />

      <div className="flex flex-col items-center gap-1.5">
        {GEARS.map((gear) => {
          const isActive = activeGear === gear.code;
          return (
            <button
              key={gear.code}
              type="button"
              onClick={() => jumpTo(gear.target)}
              title={gear.label}
              aria-label={`Ir a ${gear.label}`}
              className={`relative flex h-8 w-8 items-center justify-center rounded-md font-mono text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B] ${
                isActive ? 'text-white' : 'text-[#A1A1AA] hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="railGearHighlight"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[#C81E2B]"
                />
              ) : null}
              <span className="relative z-10">{gear.code}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
