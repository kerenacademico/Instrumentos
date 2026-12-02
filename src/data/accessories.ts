import { AccessoryCategory } from "@/types/instrument";
import { AccessoryItem } from "@/types/accessory";

export const ACCESSORY_LABELS: Record<AccessoryCategory, string> = {
  microfonos: "Micrófonos",
  cables: "Cables",
  repuestos: "Repuestos",
};

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: "acc-mic-01",
    slug: "microfono-condensador-c414-studio",
    name: "Condensador Multipatrón C414 Studio",
    brand: "AKG Pro",
    category: "microfonos",
    price: 940,
    stock: 5,
    shortDescription:
      "Cápsula de diafragma grande con 9 patrones polares para voces, guitarras acústicas e instrumentos de cuerda.",
    specHighlight: "Diafragma 1\" · 9 patrones polares · Pad -18 dB",
    accentColor: "#22d3ee",
  },
  {
    id: "acc-mic-02",
    slug: "microfono-dinamico-vocal-sm58-pro",
    name: "Micrófono Dinámico Cardioide Stage",
    brand: "Shure",
    category: "microfonos",
    price: 125,
    stock: 14,
    shortDescription:
      "Estándar de directo con cápsula neumática anti-golpes y respuesta enfocada en presencia vocal.",
    specHighlight: "Cardioide · 50 Hz – 15 kHz · Filtro anti-pop",
    accentColor: "#38bdf8",
  },
  {
    id: "acc-mic-03",
    slug: "kit-microfonos-bateria-5p",
    name: "Set Micrófonos de Batería 5 Piezas",
    brand: "Sennheiser",
    category: "microfonos",
    price: 590,
    stock: 4,
    shortDescription:
      "Pack completo para bombo, caja y toms con pinzas de aro y estuche rígido de gira.",
    specHighlight: "1 dinámico bombo + 4 toms/caja · Estuche rígido",
    accentColor: "#34d399",
  },
  {
    id: "acc-cable-01",
    slug: "cable-xlr-balanceado-neutrik-6m",
    name: "Cable XLR Balanceado Studio 6m",
    brand: "Mogami Gold",
    category: "cables",
    price: 68,
    stock: 22,
    shortDescription:
      "Conductor OFC libre de oxígeno con blindaje espiral de cobre y conectores Neutrik bañados en oro.",
    specHighlight: "6 metros · XLR M/H Neutrik · Bajo ruido",
    accentColor: "#fbbf24",
  },
  {
    id: "acc-cable-02",
    slug: "cable-instrumento-trenzado-5m",
    name: "Cable Instrumento Jack 1/4\" Trenzado 5m",
    brand: "Fender Deluxe",
    category: "cables",
    price: 38,
    stock: 30,
    shortDescription:
      "Malla tweed anti-enredos con punta recta a ángulo de 90° para guitarra o bajo en escenario.",
    specHighlight: "5 metros · Jack 6.3 mm recto/L · Blindaje 95%",
    accentColor: "#f59e0b",
  },
  {
    id: "acc-cable-03",
    slug: "pack-cables-patch-pedalboard-x3",
    name: "Set Cables Patch Planos Pedalboard (x3)",
    brand: "Ernie Ball",
    category: "cables",
    price: 44,
    stock: 18,
    shortDescription:
      "Conectores planos de perfil mínimo para optimizar pedaleras compactas sin pérdida de señal.",
    specHighlight: "Pack 3 uds. · 15 cm · Conectores perfil plano",
    accentColor: "#fb923c",
  },
  {
    id: "acc-rep-01",
    slug: "cuerdas-guitarra-electrica-010-046",
    name: "Cuerdas Guitarra Níquel .010–.046 (Pack x3)",
    brand: "D'Addario NYXL",
    category: "repuestos",
    price: 42,
    stock: 28,
    shortDescription:
      "Aleación de acero de alto carbono para mayor estabilidad de afinación y armónicos definidos.",
    specHighlight: "Calibre .010–.046 · Pack 3 juegos",
    accentColor: "#e11d48",
  },
  {
    id: "acc-rep-02",
    slug: "cuerdas-violin-44-resina-pirastro",
    name: "Set Cuerdas Violín 4/4 + Resina Pro",
    brand: "Thomastik Dominant",
    category: "repuestos",
    price: 76,
    stock: 11,
    shortDescription:
      "Núcleo sintético flexible con respuesta cálida de arco y pastilla de resina natural incluida.",
    specHighlight: "Escala 4/4 · Tensión media · Incluye resina",
    accentColor: "#be123c",
  },
  {
    id: "acc-rep-03",
    slug: "boquilla-trompeta-3c-plateada",
    name: "Boquilla Trompeta 3C Plateada + Aceite",
    brand: "Bach Artisan",
    category: "repuestos",
    price: 92,
    stock: 9,
    shortDescription:
      "Copa mediana 3C de respuesta versátil para registro agudo y medio, acompañada de aceite sintético de pistones.",
    specHighlight: "Copa 3C plata · Incluye aceite de válvulas",
    accentColor: "#d97706",
  },
];
