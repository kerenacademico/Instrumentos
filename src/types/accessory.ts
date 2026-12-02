import { AccessoryCategory, CartProduct } from "@/types/instrument";

export interface AccessoryItem extends CartProduct {
  category: AccessoryCategory;
  specHighlight: string;
  accentColor: string;
  imageUrl?: string;
  backImageUrl?: string;
}
