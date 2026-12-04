import { Instrument, InstrumentCategory } from "@/types/instrument";

export const CATEGORY_LABELS: Record<InstrumentCategory, string> = {
  guitarras: "Guitarras",
  bajos: "Bajos",
  teclados: "Teclados y Pianos",
  percusion: "Percusión",
  vientos: "Trompetas",
  cuerdas: "Violines",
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
    hasPhotoAsset: true,
    modelUrl: "/models/guitarra.glb",
    hasGlbModel: false,
    accentColor: "#f59e0b",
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
      "Sustain profundo y ataque contundente gracias a su construcción en caoba maciza con mástil encolado. Equipada con pastillas humbucker de alnico para tonos cálidos en limpio y saturación rica en overdrive.",
    imageUrl: "/images/guitarra_Les_frente.png",
    backImageUrl: "/images/guitarra_Les_atras.jpg",
    hasPhotoAsset: true,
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
    id: "inst-guitar-03",
    slug: "fender-telecaster-blonde-ash",
    name: "Telecaster Custom Blonde Ash",
    brand: "Fender",
    category: "guitarras",
    price: 1520,
    stock: 4,
    shortDescription:
      "Cuerpo de fresno translúcido con puente de 3 selletas de latón y ataque percusivo.",
    description:
      "Clásico sonido twang articulado para country, indie y rock de estudio. Mástil de arce satinado de respuesta inmediata y selector de 3 posiciones con circuito treble-bleed.",
    imageUrl: "/images/guitarra_Telecaster_frente.jpg",
    backImageUrl: "/images/guitarra_Telecaster_atras.jpg",
    hasPhotoAsset: true,
    modelUrl: "/models/telecaster.glb",
    hasGlbModel: false,
    accentColor: "#eab308",
    specs: {
      material: "Fresno ligero y arce",
      origin: "EE. UU.",
      weight: "3.4 kg",
      highlight: "Selletas de latón compensadas · Twang clásico",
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
      "Diseñado para ofrecer articulación rápida y graves sólidos en cualquier mezcla. Su mástil delgado facilita el slap y las líneas melódicas rápidas, mientras el circuito pasivo permite mezclar ambas pastillas con precisión.",
    imageUrl: "/images/bajo_frente.png",
    backImageUrl: "/images/bajo_atras.jpg",
    hasPhotoAsset: true,
    modelUrl: "/models/bajo.glb",
    hasGlbModel: false,
    accentColor: "#818cf8",
    specs: {
      material: "Alder y arce",
      origin: "México",
      weight: "4.0 kg",
      highlight: "20 trastes medium jumbo · Doble pastilla Jazz Bass",
    },
  },
  {
    id: "inst-bass-02",
    slug: "music-man-stingray-5-active",
    name: "StingRay 5 Cuerdas Active",
    brand: "Music Man",
    category: "bajos",
    price: 1760,
    stock: 3,
    shortDescription:
      "Bajo activo de 5 cuerdas con preamplificador de 3 bandas y quinta cuerda definida.",
    description:
      "Humbucker de alnico de gran salida combinado con electrónica activa de 18V para graves profundos, pegada moderna en funk y firmeza tonal en afinaciones graves.",
    imageUrl: "/images/guitarra_StingRay_frente.jpg",
    backImageUrl: "/images/guitarra_StingRay_atras.jpg",
    hasPhotoAsset: true,
    modelUrl: "/models/bajo-5.glb",
    hasGlbModel: false,
    accentColor: "#6366f1",
    specs: {
      material: "Fresno selecto y arce tostado",
      origin: "EE. UU.",
      weight: "4.3 kg",
      highlight: "Previo activo 3 bandas · Humbucker Alnico",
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
      "Motor híbrido con osciladores de alta estabilidad, filtro paso-bajo resonante y matriz de modulación directa en panel. Ideal para diseño sonoro en estudio y ejecución expresiva en directo con aftertouch.",
    imageUrl: "/images/teclado_frente.png",
    backImageUrl: "/images/teclado_atras.jpg",
    hasPhotoAsset: true,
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
      "Piano de escenario con acabado ébano brillo, 88 teclas, tapa abierta con soporte, arpa interna visible, caja de resonancia de abeto y herrajes dorados. Ideal para escenario y teatro.",
    imageUrl: "/images/piano_escenario_frente.png",
    backImageUrl: "/images/piano_escenario_atras.jpg",
    hasPhotoAsset: true,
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
    hasPhotoAsset: true,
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
  {
    id: "inst-perc-02",
    slug: "roland-vdrums-mesh-studio",
    name: "Kit Electrónico Mesh Studio Pro",
    brand: "Roland V-Drums",
    category: "percusion",
    price: 2290,
    stock: 3,
    shortDescription:
      "Batería electrónica con parches de malla silenciosos de doble capa y módulo multipista USB.",
    description:
      "Sensibilidad dinámica realista con platos multi-zona y salida multipista directa por USB para grabación silenciosa en estudio o directo híbrido.",
    imageUrl: "/images/percusion_Kit_frente.jpg",
    backImageUrl: "/images/percusion_Kit_atras.jpg",
    hasPhotoAsset: true,
    modelUrl: "/models/bateria-electronica.glb",
    hasGlbModel: false,
    accentColor: "#14b8a6",
    specs: {
      material: "Rack aluminio y parches de malla",
      origin: "Japón",
      weight: "24.5 kg",
      highlight: "Módulo multicapa USB · Platos 3 zonas",
    },
  },
  {
    id: "inst-wind-01",
    slug: "bach-stradivarius-trompeta-bb",
    name: "Trompeta Bb Latón Dorado",
    brand: "Bach Stradivarius",
    category: "vientos",
    price: 2450,
    stock: 3,
    shortDescription:
      "Trompeta profesional en Si bemol con campana martillada a mano en latón dorado.",
    description:
      "Proyección brillante y centro tonal firme para orquesta, jazz y sección de metales. Equipada con pistones Monel de acción rápida y tudel inverso de respuesta libre.",
    imageUrl: "/images/Trompeta_frente.jpg",
    backImageUrl: "/images/Trompeta_atras.jpg",
    hasPhotoAsset: true,
    modelUrl: "/models/trompeta.glb",
    hasGlbModel: false,
    accentColor: "#d97706",
    specs: {
      material: "Latón dorado lacado",
      origin: "EE. UU.",
      weight: "1.1 kg",
      highlight: "Campana #37 martillada a mano · Pistones Monel",
    },
  },
  {
    id: "inst-str-01",
    slug: "cremona-violin-44-arce",
    name: "Violín Acústico 4/4 Arce Flameado",
    brand: "Cremona Master",
    category: "cuerdas",
    price: 1850,
    stock: 4,
    shortDescription:
      "Violín de luthier talla 4/4 con tapa de abeto alpino y fondo de arce flameado.",
    description:
      "Barnizado al aceite en tono ámbar borgoña para máxima resonancia armónica. Incluye arco de pernambuco octogonal, puente tallado a mano y estuche térmico de estudio.",
    imageUrl: "/images/Violín_frente.png",
    backImageUrl: "/images/Violín_atras.jpg",
    hasPhotoAsset: true,
    modelUrl: "/models/violin.glb",
    hasGlbModel: false,
    accentColor: "#be123c",
    specs: {
      material: "Abeto alpino, arce flameado y ébano",
      origin: "Italia",
      weight: "0.48 kg",
      highlight: "Barniz al aceite · Arco pernambuco incluido",
    },
  },
];

export function getInstrumentBySlug(slug: string): Instrument | undefined {
  return INSTRUMENTS.find((item) => item.slug === slug);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
