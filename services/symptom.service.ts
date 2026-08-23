import { symptoms } from "@/data/symptoms";
import type { Symptom } from "@/models/symptom";

export async function getSymptoms(): Promise<Symptom[]> {
  return symptoms;
}

export async function getSymptomBySlug(slug: string): Promise<Symptom | null> {
  return symptoms.find((symptom) => symptom.slug === slug) ?? null;
}
