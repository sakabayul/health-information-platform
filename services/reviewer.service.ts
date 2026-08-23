import { reviewers } from "@/data/reviewers";
import type { MedicalReviewer } from "@/models/reviewer";

export async function getReviewers(): Promise<MedicalReviewer[]> {
  return reviewers;
}

export async function getReviewerBySlug(slug: string): Promise<MedicalReviewer | null> {
  return reviewers.find((reviewer) => reviewer.slug === slug) ?? null;
}
