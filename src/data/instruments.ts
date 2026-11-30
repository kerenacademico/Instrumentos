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
    imageUrl: "/images/guitarra.jpg",
    modelUrl: "/models/stratocaster-sunburst.glb",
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
      "Cuerpo sólido de caoba con tapa de arce y humbuckers de alta ganancia.",
    description:
      "Sustain profundo y ataque contundente gracias a su construcción en caoba maciza con mástil encolado. Equipada con pastillas humbucker de alnico para tonos cálidos en limpio y saturación rica en overdrive.",
    imageUrl: "/images/guitarra_gibson.jpg",
    modelUrl: "/models/les-paul-ebony.glb",
    accentColor: "#eab308",
    specs: {
      material: "Caoba y diapasón de palorrosa",
      origin: "EE. UU.",
      weight: "4.1 kg",
      highlight: "Pastillas Humbucker Alnico V",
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
      "Bajo eléctrico de 4 cuerdas con mástil estrecho y doble pastilla single-coil.",
    description:
      "Diseñado para ofrecer articulación rápida y graves sólidos en cualquier mezcla. Su mástil delgado facilita el slap y las líneas melódicas rápidas, mientras el circuito pasivo permite mezclar ambas pastillas con precisión.",
    imageUrl: "/images/bajo.jpg",
    modelUrl: "/models/jazz-bass-midnight.glb",
    accentColor: "#38bdf8",
    specs: {
      material: "Fresno ligero y arce",
      origin: "México",
      weight: "4.0 kg",
      highlight: "20 trastes medium jumbo",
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
      "Sintetizador polifónico de 61 teclas semicontrapesadas con filtro analógico.",
    description:
      "Motor híbrido con osciladores de alta estabilidad, filtro paso-bajo resonante y matriz de modulación directa en panel. Ideal para diseño sonoro en estudio y ejecución expresiva en directo con aftertouch.",
    imageUrl: "/images/teclado.jpg",
    modelUrl: "/models/synth-stage-61.glb",
    accentColor: "#a855f7",
    specs: {
      material: "Chasis de acero y paneles de nogal",
      origin: "EE. UU.",
      weight: "9.2 kg",
      highlight: "8 voces polifónicas y secuenciador por pasos",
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
      "88 teclas con acción de martillo graduada y librería de pianos acústicos.",
    description:
      "Pensado para pianistas exigentes que necesitan respuesta orgánica de teclado acústico en un formato portátil. Incluye modelado de resonancia simpática, efectos dedicados y salidas balanceadas de estudio.",
    imageUrl: "/images/piano_escenario.jpg",
    modelUrl: "/models/piano-grand-88.glb",
    accentColor: "#ef4444",
    specs: {
      material: "Aluminio anodizado y madera",
      origin: "Suecia",
      weight: "15.4 kg",
      highlight: "Teclado Kawai Hammer Action de 88 teclas",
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
    imageUrl: "/images/percusion.jpg",
    modelUrl: "/models/bateria-maple-fusion.glb",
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
