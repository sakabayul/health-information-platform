import type { Symptom } from "@/models/symptom";

const symptomNames = ["Sakit kepala", "Demam", "Batuk", "Mual", "Pusing", "Mudah lelah", "Nyeri perut", "Sesak napas", "Ruam kulit", "Sulit tidur"];

export const symptoms: Symptom[] = symptomNames.map((name, index) => ({
  id: `symptom-${String(index + 1).padStart(3, "0")}`,
  slug: name.toLowerCase().replaceAll(" ", "-"),
  name,
  description: `Informasi umum tentang ${name} dan hal yang perlu diperhatikan.`,
  commonCauses: ["Penyebab umum dapat beragam dan perlu dilihat dalam konteks kondisi seseorang."],
  warningSigns: ["Keluhan berat atau memburuk", "Keluhan tidak membaik"],
  relatedDiseaseIds: ["disease-001", "disease-002"],
  relatedArticleIds: ["article-001", "article-003"],
}));
