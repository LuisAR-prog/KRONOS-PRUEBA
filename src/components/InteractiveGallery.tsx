import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_ITEMS } from '../data/transmissionData';
import { GearReveal } from './GearReveal';
import { MediaFrame } from './MediaFrame';

export function InteractiveGallery() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string>('converter');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeItem = GALLERY_ITEMS[activeIndex];
  const selectedHotspot = activeItem.hotspots?.find(
    (h) => h.id === activeHotspotId
  ) ?? activeItem.hotspots?.[0];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="galeria" className="bg-[#0A0A0C] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <GearReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#C81E2B]">
                Explorador Visual Interactivo
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Ingeniería y detalles del laboratorio
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Imagen anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#C81E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[48px] text-center font-mono text-xs text-[#A1A1AA] tabular-nums">
                0{activeIndex + 1} / 0{GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente imagen"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#121215] text-[#F4F4F5] transition-colors hover:border-[#C81E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </GearReveal>

        <GearReveal delay={0.08}>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Main Interactive Stage */}
            <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#121215] lg:col-span-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.01 }
                    }
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <MediaFrame
                      src={activeItem.src}
                      alt={activeItem.alt}
                      aspectClass="h-full w-full"
                      title={activeItem.title}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/75 via-transparent to-transparent" />

                {/* Interactive Hotspots on Cutaway Transmission */}
                {activeItem.hotspots?.map((spot, idx) => {
                  const isSpotActive = selectedHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{
                        left: `${spot.xPercent}%`,
                        top: `${spot.yPercent}%`,
                      }}
                      aria-label={`Inspeccionar ${spot.title}`}
                      className={`absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isSpotActive
                          ? 'border-white bg-[#C81E2B] text-white scale-110'
                          : 'border-white/50 bg-[#0A0A0C]/85 text-[#F4F4F5] hover:border-[#C81E2B]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label="Ampliar imagen"
                  className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0A0A0C]/80 text-[#F4F4F5] backdrop-blur-sm transition-colors hover:border-[#C81E2B]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Side Information & Interactive Hotspot Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121215] p-6 lg:col-span-4">
              <div>
                <span className="font-mono text-xs text-[#C81E2B]">
                  {activeItem.label}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F4F5]">
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {activeItem.caption}
                </p>

                {selectedHotspot ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedHotspot.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-6 rounded-lg border border-[#C81E2B]/35 bg-[#170D10] p-4"
                    >
                      <p className="text-xs font-semibold text-[#F4F4F5]">
                        {selectedHotspot.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                        {selectedHotspot.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                ) : null}
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <p className="text-xs text-[#71717A]">
                  Seleccione una miniatura inferior para inspeccionar cada vista.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Animated Thumbnail Strip */}
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`group overflow-hidden rounded-lg border text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B] ${
                    isSelected
                      ? 'border-[#C81E2B] bg-[#161214]'
                      : 'border-white/[0.08] bg-[#121215] hover:border-white/25'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2.5 py-2">
                    <span
                      className={`block truncate text-xs font-medium ${
                        isSelected ? 'text-white' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </GearReveal>
      </div>

      {/* Lightbox Modal for High-Resolution Inspection */}
      <AnimatePresence>
        {isLightboxOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/15 bg-[#0D0D10]"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0A0A0C]/90 text-white hover:border-[#C81E2B]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-full object-contain bg-[#0A0A0C]"
              />
              <div className="border-t border-white/[0.08] px-6 py-4">
                <p className="font-display text-xl font-semibold text-[#F4F4F5]">
                  {activeItem.title}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
