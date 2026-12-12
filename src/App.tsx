import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Footer } from './components/Footer';
import { PlanetaryScrollDivider } from './components/GearReveal';
import { HeroSection } from './components/HeroSection';
import { InteractiveGallery } from './components/InteractiveGallery';
import { Navbar } from './components/Navbar';
import { PereiraAndBookingSection } from './components/PereiraAndBookingSection';
import { ServicesBento } from './components/ServicesBento';
import { TransmissionScrollRail } from './components/TransmissionScrollRail';
import { UsageAndTechSection } from './components/UsageAndTechSection';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from './data/transmissionData';

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const floatingWhatsApp = buildWhatsAppUrl(
    'Hola Kronos Lab, deseo asesoría técnica en cajas automáticas.'
  );

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F5]">
      <Navbar />
      <TransmissionScrollRail />

      <main>
        <HeroSection onExploreGallery={() => scrollToSection('galeria')} />

        <PlanetaryScrollDivider label="Kronos Lab · Arquitectura" />

        <InteractiveGallery />

        <PlanetaryScrollDivider label="Kronos Lab · Servicios" />

        <ServicesBento />

        <PlanetaryScrollDivider label="Kronos Lab · Operación" />

        <UsageAndTechSection />

        <PlanetaryScrollDivider label="Kronos Lab · Pereira" />

        <PereiraAndBookingSection />
      </main>

      <Footer />

      {/* Direct Floating WhatsApp Action */}
      <motion.a
        href={floatingWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir a Kronos Lab por WhatsApp al ${WHATSAPP_DISPLAY}`}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-[#C81E2B] px-4 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </motion.a>
    </div>
  );
}
