import type { ImageAsset } from "@/models/common";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: ImageAsset;
}
