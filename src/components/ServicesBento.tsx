import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { buildWhatsAppUrl, MINIMAL_SERVICES } from '../data/transmissionData';
import { GearReveal } from './GearReveal';

export function ServicesBento() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="servicios"
      className="border-t border-white/[0.08] bg-[#0D0D10] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <GearReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#C81E2B]">
                Servicios Especializados
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Lo esencial para su transmisión
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#A1A1AA]">
              Intervenciones de laboratorio con trazabilidad de fluidos y
              garantía escrita en Pereira.
            </p>
          </div>
        </GearReveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {MINIMAL_SERVICES.map((service, idx) => (
            <GearReveal
              key={service.id}
              delay={0.05 * idx}
              direction={idx % 2 === 0 ? 'left' : 'right'}
            >
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121215] p-6 transition-colors duration-200 hover:border-[#C81E2B]/55 sm:p-7"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                    {service.index} {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4 text-xs">
                  <span className="font-mono text-[#A1A1AA] tabular-nums">
                    Garantía: {service.warranty}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Kronos Lab, quiero cotizar el servicio: ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#F4F4F5] transition-colors hover:text-[#DC2626]"
                  >
                    <span>Consultar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            </GearReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
