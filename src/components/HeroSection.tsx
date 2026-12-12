import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { assetUrl, buildWhatsAppUrl, HERO_STATS, WHATSAPP_DISPLAY } from '../data/transmissionData';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  onExploreGallery: () => void;
}

export function HeroSection({ onExploreGallery }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const gearSpin = useTransform(scrollY, [0, 700], [0, 140]);
  const counterSpin = useTransform(scrollY, [0, 700], [0, -210]);
  const imageParallaxY = useTransform(scrollY, [0, 600], [0, 18]);

  const whatsappUrl = buildWhatsAppUrl(
    'Hola Kronos Lab, necesito asesoría o diagnóstico para mi caja automática en Pereira.'
  );

  return (
    <section id="inicio" className="border-b border-white/[0.08] bg-[#0A0A0C]">
      <div className="mx-auto max-w-[1200px] px-6 pb-12 pt-10 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Minimalist luxury value proposition */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#A1A1AA]">
                Pereira, Risaralda · Ingeniería en Cajas Automáticas
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.4rem,4.2vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F4F5]">
                Precisión mecánica para transmisiones de alta gama
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Diagnóstico en banco hidráulico, mecatrónica y diálisis ATF en
                sala limpia.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DC2626] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
              </a>

              <button
                type="button"
                onClick={onExploreGallery}
                className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:text-[#DC2626] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E2B]"
              >
                <span>Ver galería interactiva</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Kronos Lab Cutaway Visual with scroll-driven planetary motion */}
          <div className="relative lg:col-span-7">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imageParallaxY }}
              className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#121215]"
            >
              <MediaFrame
                src={assetUrl('src/assets/images/kronos_lab_cutaway_1797044508227.jpg')}
                alt="Kronos Lab Ingeniería en Cajas Automáticas — corte 3D de transmisión automática"
                aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
                title="Kronos Lab"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/65 via-transparent to-transparent" />

              {/* Scroll-driven mechanical planetary gear accent */}
              <div className="pointer-events-none absolute right-4 top-4 hidden sm:flex items-center justify-center rounded-full border border-white/10 bg-[#0A0A0C]/80 p-2 backdrop-blur-sm">
                <div className="relative flex h-10 w-10 items-center justify-center">
                  <motion.svg
                    style={prefersReducedMotion ? undefined : { rotate: gearSpin }}
                    viewBox="0 0 44 44"
                    className="h-10 w-10 text-white/40"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeDasharray="4 3"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="13"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </motion.svg>
                  <motion.svg
                    style={prefersReducedMotion ? undefined : { rotate: counterSpin }}
                    viewBox="0 0 24 24"
                    className="absolute h-5 w-5 text-[#C81E2B]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="2.5 2.5"
                    />
                    <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                  </motion.svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Minimalist 4-column proof strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-7 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.value} className="space-y-1">
              <div className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] tabular-nums">
                {stat.value}
              </div>
              <p className="text-xs text-[#A1A1AA]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
