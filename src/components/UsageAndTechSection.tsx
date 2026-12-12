import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { assetUrl, SHIFT_POSITIONS, type ShiftPosition } from '../data/transmissionData';
import { GearReveal } from './GearReveal';
import { MediaFrame } from './MediaFrame';

export function UsageAndTechSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedGear, setSelectedGear] = useState<ShiftPosition>(
    SHIFT_POSITIONS[0]
  );

  return (
    <section
      id="uso"
      className="border-t border-white/[0.08] bg-[#0A0A0C] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <GearReveal>
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#121215]">
                <MediaFrame
                  src={assetUrl('src/assets/images/luxury_cockpit_shifter_1797044118189.jpg')}
                  alt="Palanca selectora automática en cuero negro con iluminación roja"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                  title="Selector P-R-N-D-S"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121215] p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#C81E2B]">
                  Guía Básica de Uso
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#F4F4F5]">
                  Cuidado esencial en cada marcha
                </h2>

                {/* Tactile animated PRNDS selector */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {SHIFT_POSITIONS.map((pos) => {
                    const active = pos.code === selectedGear.code;
                    return (
                      <button
                        key={pos.code}
                        type="button"
                        onClick={() => setSelectedGear(pos)}
                        className={`relative flex h-11 min-w-[54px] items-center justify-center rounded-md border border-white/10 bg-[#0A0A0C] font-mono text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B] ${
                          active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="activeGearButton"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 30 }
                            }
                            className="absolute inset-0 rounded-md bg-[#C81E2B]"
                          />
                        ) : null}
                        <span className="relative z-10">{pos.code}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedGear.code}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.22 }}
                  className="mt-6 space-y-4 border-t border-white/[0.08] pt-6"
                >
                  <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                    {selectedGear.code} — {selectedGear.name}
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/[0.06] bg-[#0A0A0C] p-4">
                      <span className="block text-xs font-semibold text-[#F4F4F5]">
                        Uso correcto
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                        {selectedGear.idealUse}
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-[#0A0A0C] p-4">
                      <span className="block text-xs font-semibold text-[#DC2626]">
                        Qué evitar
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {selectedGear.avoid}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </GearReveal>
      </div>
    </section>
  );
}
