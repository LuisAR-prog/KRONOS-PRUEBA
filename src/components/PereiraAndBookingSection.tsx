import { useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  MINIMAL_SERVICES,
  WHATSAPP_DISPLAY,
} from '../data/transmissionData';
import { GearReveal } from './GearReveal';

export function PereiraAndBookingSection() {
  const [name, setName] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState(MINIMAL_SERVICES[0].title);
  const [symptom, setSymptom] = useState('');

  const customMessage = [
    'Hola Kronos Lab Pereira, quiero agendar una revisión.',
    name.trim() ? `Nombre: ${name.trim()}` : null,
    vehicle.trim() ? `Vehículo: ${vehicle.trim()}` : null,
    `Servicio: ${service}`,
    symptom.trim() ? `Detalle: ${symptom.trim()}` : null,
  ]
    .filter(Boolean)
    .join(' | ');

  const whatsappHref = buildWhatsAppUrl(customMessage);

  return (
    <section
      id="contacto"
      className="border-t border-white/[0.08] bg-[#0D0D10] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <GearReveal className="space-y-6 lg:col-span-5" direction="left">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#C81E2B]">
                Pereira, Risaralda
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Atención directa con el laboratorio
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                Escríbanos por WhatsApp para recibir orientación técnica o
                reservar espacio en banco hidráulico en Pereira y el Eje
                Cafetero.
              </p>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-5 text-sm text-[#D4D4D8]">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
                <span className="font-mono tabular-nums">+57 {WHATSAPP_DISPLAY}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
                <span>Pereira · Dosquebradas · Cerritos</span>
              </div>
            </div>
          </GearReveal>

          <GearReveal className="lg:col-span-7" direction="right" delay={0.08}>
            <div className="rounded-xl border border-white/[0.08] bg-[#121215] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                Prepare su consulta en segundos
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Su nombre
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Andrés Restrepo"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0A0C] px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-[#C81E2B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-vehicle"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Vehículo y año
                  </label>
                  <input
                    id="wa-vehicle"
                    type="text"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="Ej. Mazda CX-5 2021"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0A0C] px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-[#C81E2B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="wa-service"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Servicio de interés
                </label>
                <select
                  id="wa-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0A0C] px-3.5 py-2 text-sm text-[#F4F4F5] focus:border-[#C81E2B] focus:outline-none"
                >
                  {MINIMAL_SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                  <option value="Diagnóstico General">Diagnóstico General</option>
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="wa-symptom"
                  className="block text-xs font-medium text-[#D4D4D8]"
                >
                  Síntoma o consulta (opcional)
                </label>
                <input
                  id="wa-symptom"
                  type="text"
                  value={symptom}
                  onChange={(e) => setSymptom(e.target.value)}
                  placeholder="Ej. Golpe suave al pasar de P a D o cambio de aceite ATF"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0A0C] px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-[#C81E2B] focus:outline-none"
                />
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-md bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E2B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enviar por WhatsApp ({WHATSAPP_DISPLAY})</span>
              </a>
            </div>
          </GearReveal>
        </div>
      </div>
    </section>
  );
}
