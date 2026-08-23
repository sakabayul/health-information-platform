import { diseases } from "@/data/diseases";
import type { Disease } from "@/models/disease";

export async function getDiseases(): Promise<Disease[]> {
  return diseases;
}

export async function getDiseaseBySlug(slug: string): Promise<Disease | null> {
  return diseases.find((disease) => disease.slug === slug) ?? null;
}
