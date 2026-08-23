import type { ImageAsset } from "@/models/common";

export interface Author {
  id: string;
  name: string;
  slug: string;
  bio: string;
  avatar?: ImageAsset;
  role: string;
}
