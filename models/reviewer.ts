import type { ImageAsset } from "@/models/common";

export interface MedicalReviewer {
  id: string;
  name: string;
  slug: string;
  title: string;
  specialization?: string;
  bio: string;
  avatar?: ImageAsset;
}
