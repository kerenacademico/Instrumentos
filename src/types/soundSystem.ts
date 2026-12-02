import { CartProduct } from "@/types/instrument";

export type SoundProfileId =
  | "studio-monitor"
  | "pa-active"
  | "subwoofer"
  | "vintage-cab"
  | "line-array"
  | "stage-wedge";

export interface SoundSystem extends CartProduct {
  category: "bafles";
  channelLabel: string;
  shortTag: string;
  description: string;
  imageUrl: string;
  backImageUrl?: string;
  hasPhotoAsset?: boolean;
  profileId: SoundProfileId;
  specs: {
    rmsPower: string;
    frequencyResponse: string;
    idealUse: string;
  };
  accentColor: string;
  rimColor: string;
  ambientColor: string;
  fogColor: string;
  particleColor: string;
  backdropGlow: string;
  badgeClass: string;
}
