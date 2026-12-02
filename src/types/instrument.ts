export type InstrumentCategory =
  | "guitarras"
  | "bajos"
  | "teclados"
  | "percusion"
  | "vientos"
  | "cuerdas";

export type AccessoryCategory = "microfonos" | "cables" | "repuestos";

export type ProductCategory =
  | InstrumentCategory
  | "bafles"
  | AccessoryCategory;

export interface CartProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  stock: number;
  shortDescription: string;
}

export interface Instrument extends CartProduct {
  category: InstrumentCategory;
  description: string;
  imageUrl: string;
  backImageUrl?: string;
  hasPhotoAsset?: boolean;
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
  instrument: CartProduct;
  quantity: number;
}
