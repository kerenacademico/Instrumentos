export type InstrumentCategory =
  | "guitarras"
  | "bajos"
  | "teclados"
  | "percusion";

export interface Instrument {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: InstrumentCategory;
  price: number;
  stock: number;
  shortDescription: string;
  description: string;
  imageUrl: string;
  backImageUrl?: string;
  modelUrl: string;
  hasGlbModel?: boolean;
  accentColor: string;
  specs: {
    material: string;
    origin: string;
    weight: string;
    highlight: string;
  };
}

export interface CartItem {
  instrument: Instrument;
  quantity: number;
}
