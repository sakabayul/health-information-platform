import type { Disease } from "@/models/disease";

const diseaseNames = ["Diabetes", "Hipertensi", "Asma", "Influenza", "Migrain", "Gastritis", "Anemia", "Dermatitis"];

export const diseases: Disease[] = diseaseNames.map((name, index) => ({
  id: `disease-${String(index + 1).padStart(3, "0")}`,
  slug: name.toLowerCase().replaceAll(" ", "-"),
  name,
  shortDescription: `Informasi umum mengenai ${name} dan hal yang perlu dipahami.`,
  description: `${name} adalah kondisi yang memiliki gejala dan faktor risiko yang perlu dibahas bersama tenaga medis.`,
  symptoms: ["Mudah lelah", "Perubahan kondisi tubuh"],
  causes: ["Beragam faktor dapat berperan"],
  riskFactors: ["Riwayat keluarga", "Pola hidup"],
  diagnosis: "Diagnosis dilakukan oleh tenaga medis melalui evaluasi yang sesuai.",
  treatment: "Penanganan bergantung pada kondisi dan anjuran tenaga medis.",
  prevention: "Kebiasaan sehat dapat membantu menurunkan sebagian risiko.",
  warningSigns: ["Gejala memburuk", "Keluhan menetap"],
  relatedArticleIds: ["article-001", "article-002"],
}));
