export const WHATSAPP_NUMBER = '573107130806';
export const WHATSAPP_DISPLAY = '310 713 0806';

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\//, '')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface GalleryHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  hotspots?: GalleryHotspot[];
}

export interface MinimalService {
  id: string;
  index: string;
  title: string;
  summary: string;
  warranty: string;
}

export interface ShiftPosition {
  code: 'P' | 'R' | 'N' | 'D' | 'S';
  name: string;
  idealUse: string;
  avoid: string;
}

export const HERO_STATS = [
  { value: '24 Meses', label: 'Garantía escrita' },
  { value: '100 %', label: 'Diálisis térmica ATF' },
  { value: 'Banco TCU', label: 'Prueba hidráulica en vivo' },
  { value: 'Pereira', label: 'Cobertura Eje Cafetero' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'cutaway',
    label: 'Arquitectura 3D',
    title: 'Anatomía de Transmisión Automática Kronos Lab',
    caption:
      'Toque los puntos activos sobre la transmisión para explorar los módulos críticos que calibramos en laboratorio.',
    src: assetUrl('src/assets/images/kronos_lab_cutaway_1797044508227.jpg'),
    alt: 'Corte transversal 3D de caja automática Kronos Lab con detalles metálicos y rojo carmesí',
    hotspots: [
      {
        id: 'converter',
        xPercent: 56,
        yPercent: 48,
        title: 'Convertidor de Par',
        detail:
          'Transmite el torque hidráulico del motor y elimina vibraciones entre 55 y 85 km/h mediante el embrague lock-up.',
      },
      {
        id: 'planetary',
        xPercent: 74,
        yPercent: 44,
        title: 'Trenes Planetarios y Embragues',
        detail:
          'Conjuntos multidisco sumergidos en ATF que ejecutan cada marcha con tolerancias micrométricas.',
      },
      {
        id: 'mechatronics',
        xPercent: 80,
        yPercent: 68,
        title: 'Cuerpo de Válvulas y Mecatrónica',
        detail:
          'Cerebro hidráulico y solenoides PWM que regulan la suavidad y presión de cada cambio.',
      },
    ],
  },
  {
    id: 'emblem',
    label: 'Emblema',
    title: 'Identidad Kronos Lab',
    caption:
      'Ingeniería en cajas automáticas enfocada en precisión mecánica, limpieza de laboratorio y trazabilidad.',
    src: assetUrl('src/assets/images/kronos_lab_emblem_1797044507185.jpg'),
    alt: 'Emblema metálico y rojo de engranaje planetario Kronos Lab Ingeniería en Cajas Automáticas',
  },
  {
    id: 'bench',
    label: 'Laboratorio',
    title: 'Estación de Pruebas Hidráulicas',
    caption:
      'Sala limpia equipada para simular presión, flujo y temperatura real antes de instalar en el vehículo.',
    src: assetUrl('src/assets/images/lab_mechatronics_bench_1797044117513.jpg'),
    alt: 'Laboratorio limpio Kronos Lab con banco hidráulico en negro mate y rojo',
  },
  {
    id: 'valvebody',
    label: 'Mecatrónica',
    title: 'Desarme y Calibración de Solenoides',
    caption:
      'Inspección simétrica de válvulas reguladoras, bobinas y conductos hidráulicos bajo estándar OEM.',
    src: assetUrl('src/assets/images/torque_converter_craft_1797044117584.jpg'),
    alt: 'Componentes de cuerpo de válvulas, solenoides y convertidor sobre mesa de carbono negro',
  },
  {
    id: 'gearset',
    label: 'Planetarios',
    title: 'Precisión en Acero y Fricción',
    caption:
      'Reconstrucción integral con discos de fricción originales y sellos térmicos para exigencia en montaña.',
    src: assetUrl('src/assets/images/hero_gearbox_luxury_1797044116656.jpg'),
    alt: 'Engranajes planetarios en acero cepillado sobre fondo negro mate con luz roja lateral',
  },
  {
    id: 'card',
    label: 'Pereira',
    title: 'Atención Directa en Pereira, Risaralda',
    caption:
      'Cobertura metropolitana y Eje Cafetero con asesoría directa por WhatsApp al +57 310 713 0806.',
    src: assetUrl('src/assets/images/kronos_lab_card_1797044507597.jpg'),
    alt: 'Tarjeta corporativa negra y roja de Kronos Lab en Pereira Colombia',
  },
];

export const MINIMAL_SERVICES: MinimalService[] = [
  {
    id: 'overhaul',
    index: '01.',
    title: 'Reconstrucción Integral',
    summary:
      'Overhaul en sala limpia con repuestos OEM, discos de fricción nuevos y prueba dinámica.',
    warranty: '24 meses',
  },
  {
    id: 'mechatronics',
    index: '02.',
    title: 'Mecatrónica y TCU',
    summary:
      'Calibración de cuerpos de válvulas, solenoides PWM y programación electrónica.',
    warranty: '18 meses',
  },
  {
    id: 'dialysis',
    index: '03.',
    title: 'Diálisis Térmica ATF',
    summary:
      'Renovación del 100 % del fluido hidráulico y filtros para cajas AT, CVT, DSG e híbridas.',
    warranty: 'Fluido certificado',
  },
  {
    id: 'torque',
    index: '04.',
    title: 'Convertidores y Doble Embrague',
    summary:
      'Eliminación de vibraciones en subida y ajuste de embragues húmedos o secos (DSG / PDK).',
    warranty: '18 meses',
  },
];

export const SHIFT_POSITIONS: ShiftPosition[] = [
  {
    code: 'P',
    name: 'Parking',
    idealUse:
      'En lomas de Pereira: ponga N, active freno de mano, suelte el pedal y luego pase a P.',
    avoid: 'Dejar el peso del vehículo colgado solo en P sin freno de estacionamiento.',
  },
  {
    code: 'R',
    name: 'Reversa',
    idealUse:
      'Engranar únicamente con el vehículo detenido al 100 % (0 km/h).',
    avoid: 'Cambiar de R a D mientras el carro aún se mueve hacia atrás.',
  },
  {
    code: 'N',
    name: 'Neutral',
    idealUse:
      'Maniobras breves de taller o paradas prolongadas con freno de mano aplicado.',
    avoid: 'Bajar pendientes en Neutral: reduce la lubricación interna de la caja.',
  },
  {
    code: 'D',
    name: 'Drive',
    idealUse:
      'Conducción normal en ciudad y carretera; en semáforos mantenga el pie en el freno.',
    avoid: 'Acelerar bruscamente antes de sentir el acople suave tras cambiar desde N o R.',
  },
  {
    code: 'S',
    name: 'Sport / Secuencial',
    idealUse:
      'Indispensable en ascensos y descensos largos del Eje Cafetero para retención y control térmico.',
    avoid: 'Subir puertos exigentes en marchas muy altas a bajas revoluciones.',
  },
];
