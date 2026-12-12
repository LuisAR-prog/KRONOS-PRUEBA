import { WHATSAPP_DISPLAY } from '../data/transmissionData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0C] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
        <div>
          <span className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5]">
            KRONOS LAB
          </span>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            Ingeniería en Cajas Automáticas · Pereira, Colombia · +57{' '}
            {WHATSAPP_DISPLAY}
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]"
        >
          <a href="#galeria" className="transition-colors hover:text-white">
            Galería
          </a>
          <a href="#servicios" className="transition-colors hover:text-white">
            Servicios
          </a>
          <a href="#uso" className="transition-colors hover:text-white">
            Uso
          </a>
          <a href="#contacto" className="transition-colors hover:text-white">
            Contacto
          </a>
        </nav>

        <p className="text-xs text-[#71717A]">
          © {new Date().getFullYear()} Kronos Lab.
        </p>
      </div>
    </footer>
  );
}
