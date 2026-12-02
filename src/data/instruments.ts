import { Instrument, InstrumentCategory } from "@/types/instrument";

export const CATEGORY_LABELS: Record<InstrumentCategory, string> = {
  guitarras: "Guitarras",
  bajos: "Bajos",
  teclados: "Teclados",
  percusion: "Percusión",
};

export const INSTRUMENTS: Instrument[] = [
  {
    id: "inst-guitar-01",
    slug: "fender-stratocaster-vintage-sunburst",
    name: "Stratocaster Vintage Sunburst",
    brand: "Fender Custom",
    category: "guitarras",
    price: 1450,
    stock: 5,
    shortDescription:
      "Guitarra eléctrica de aliso con tres pastillas single-coil de timbre cristalino.",
    description:
      "Construida con cuerpo de aliso seleccionado y mástil de arce en perfil C moderno. Sus tres pastillas single-coil bobinadas a mano entregan agudos definidos, medios equilibrados y gran versatilidad para rock, blues y funk.",
    imageUrl: "/images/guitarra_Stratocaster_frente.jpg",
    backImageUrl: "/images/guitarra_Stratocaster_atras.jpg",
    modelUrl: "/models/guitarra.glb",
    hasGlbModel: false,
    accentColor: "#d97706",
    specs: {
      material: "Aliso y arce tostado",
      origin: "EE. UU.",
      weight: "3.5 kg",
      highlight: "Puente trémolo sincronizado de 2 puntos",
    },
  },
  {
    id: "inst-guitar-02",
    slug: "gibson-les-paul-ebony-studio",
    name: "Les Paul Ebony Studio",
    brand: "Gibson",
    category: "guitarras",
    price: 1890,
    stock: 3,
    shortDescription:
      "Cuerpo sólido de caoba con acabado ébano brillante y humbuckers de alta ganancia.",
    description:
      "Sustain profundo y ataque contundente gracias a su construcción en caoba maciza con mástil encolado. Equipada con pastillas humbucker de alnico para tonos cálidos en limpio y saturación rica en overdrive. Acabado ébano brillo con incrustaciones trapezoides y herrajes niquelados.",
    imageUrl: "/images/guitarra_Les_frente.png",
    backImageUrl: "/images/guitarra_Les_atras.jpg",
    modelUrl: "/models/guitarra-gibson.glb",
    hasGlbModel: false,
    accentColor: "#e11d48",
    specs: {
      material: "Caoba y diapasón de palorrosa",
      origin: "EE. UU.",
      weight: "4.1 kg",
      highlight: "Pastillas Humbucker Alnico V · Acabado Ébano Brillo",
    },
  },
  {
    id: "inst-bass-01",
    slug: "jazz-bass-4-cuerdas-midnight",
    name: "Jazz Bass 4 Cuerdas Midnight",
    brand: "Fender",
    category: "bajos",
    price: 1320,
    stock: 4,
    shortDescription:
      "Bajo eléctrico de 4 cuerdas con acabado Midnight Wine y doble pastilla single-coil.",
    description:
      "Diseñado para ofrecer articulación rápida y graves sólidos en cualquier mezcla. Su mástil delgado facilita el slap y las líneas melódicas rápidas, mientras el circuito pasivo permite mezclar ambas pastillas con precisión. Acabado Midnight Wine brillante con golpeador blanco y diapasón de palorrosa con incrustaciones de puntos.",
    imageUrl: "/images/bajo_frente.png",
    backImageUrl: "/images/bajo_atras.jpg",
    modelUrl: "/models/bajo.glb",
    hasGlbModel: false,
    accentColor: "#6366f1",
    specs: {
      material: "Alder y arce",
      origin: "México",
      weight: "4.0 kg",
      highlight: "20 trastes medium jumbo · Doble pastilla Jazz Bass",
    },
  },
  {
    id: "inst-key-01",
    slug: "sintetizador-analogico-prophet-stage",
    name: "Sintetizador Analógico Stage 61",
    brand: "Sequential",
    category: "teclados",
    price: 2150,
    stock: 2,
    shortDescription:
      "Sintetizador polifónico de 61 teclas con chasis rojo y panel de control completo.",
    description:
      "Motor híbrido con osciladores de alta estabilidad, filtro paso-bajo resonante y matriz de modulación directa en panel. Chasis rojo brillante con panel de control oscuro, 61 teclas (blancas y negras), drawbars, perillas, botones y pantalla OLED. Ideal para diseño sonoro en estudio y ejecución expresiva en directo con aftertouch.",
    imageUrl: "/images/teclado_frente.png",
    backImageUrl: "/images/teclado_atras.jpg",
    modelUrl: "/models/teclado.glb",
    hasGlbModel: false,
    accentColor: "#22d3ee",
    specs: {
      material: "Chasis de acero rojo y paneles de control",
      origin: "EE. UU.",
      weight: "9.2 kg",
      highlight: "61 teclas · Panel rojo · Pantalla OLED · Drawbars",
    },
  },
  {
    id: "inst-key-02",
    slug: "piano-digital-nord-grand-88",
    name: "Piano de Escenario Grand 88",
    brand: "Nord",
    category: "teclados",
    price: 2680,
    stock: 3,
    shortDescription:
      "Piano de cola negro ébano con 88 teclas, tapa abierta y herrajes dorados.",
    description:
      "Piano de escenario con acabado ébano brillo, 88 teclas (52 blancas y 36 negras), tapa abierta con soporte, arpa interna visible, cuerdas de piano, caja de resonancia de abeto y patas con ruedas doradas. Ideal para escenario y estudio.",
    imageUrl: "/images/piano_escenario_frente.png",
    backImageUrl: "/images/piano_escenario_atras.jpg",
    modelUrl: "/models/piano_escenario.glb",
    hasGlbModel: false,
    accentColor: "#fbbf24",
    specs: {
      material: "Ébano, caoba y abeto",
      origin: "EE. UU.",
      weight: "15.4 kg",
      highlight: "88 teclas · Tapa abierta · Herrajes dorados",
    },
  },
  {
    id: "inst-perc-01",
    slug: "bateria-acustica-maple-fusion",
    name: "Set Acústico Maple Fusion 5P",
    brand: "Tama Star",
    category: "percusion",
    price: 1640,
    stock: 4,
    shortDescription:
      "Batería acústica de 5 piezas en arce norteamericano con herrajes cromados.",
    description:
      "Cascos de arce de 6 capas que entregan proyección cálida, ataque equilibrado y afinación estable tanto en vivo como en grabación. Incluye bombo de 22\", caja de 14\", dos toms aéreos y tom de piso.",
    imageUrl: "/images/percusion_frente.jpg",
    backImageUrl: "/images/percusion_atras.jpg",
    modelUrl: "/models/bateria-maple-fusion.glb",
    hasGlbModel: false,
    accentColor: "#10b981",
    specs: {
      material: "Arce de 6 capas",
      origin: "Japón",
      weight: "28.0 kg",
      highlight: "Sistema de montaje flotante Star-Cast",
    },
  },
];

export function getInstrumentBySlug(slug: string): Instrument | undefined {
  return INSTRUMENTS.find((item) => item.slug === slug);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
