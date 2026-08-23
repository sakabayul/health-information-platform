import type { Article } from "@/models/article";

const image = (alt: string) => ({ url: "/images/health-placeholder.svg", alt });

export interface HealthCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const healthCategories: HealthCategory[] = [
  { id: "health-mental", name: "Kesehatan Mental", slug: "kesehatan-mental", description: "Jelajahi informasi kesehatan mental.", icon: "brain" },
  { id: "health-nutrition", name: "Nutrisi", slug: "nutrisi", description: "Pahami pola makan yang seimbang.", icon: "apple" },
  { id: "health-lifestyle", name: "Gaya Hidup", slug: "gaya-hidup", description: "Bangun kebiasaan sehat sehari-hari.", icon: "activity" },
  { id: "health-disease", name: "Penyakit", slug: "penyakit", description: "Kenali kondisi kesehatan secara umum.", icon: "heart-pulse" },
  { id: "health-symptom", name: "Gejala", slug: "gejala", description: "Pahami gejala dan tanda peringatan.", icon: "stethoscope" },
];

const articleSeeds = [
  ["Mengenali tanda tubuh membutuhkan istirahat", "tanda-tubuh-butuh-istirahat", "Gaya Hidup", "author-001"],
  ["Cara membangun pola makan yang seimbang", "pola-makan-seimbang", "Nutrisi", "author-002"],
  ["Mengapa tidur berpengaruh pada kesehatan", "tidur-dan-kesehatan", "Gaya Hidup", "author-003"],
  ["Langkah sederhana untuk mengelola stres harian", "mengelola-stres-harian", "Kesehatan Mental", "author-001"],
  ["Peran serat untuk kesehatan pencernaan", "serat-untuk-pencernaan", "Nutrisi", "author-002"],
  ["Kebiasaan yang mendukung kesehatan jantung", "kebiasaan-baik-jantung", "Gaya Hidup", "author-003"],
] as const;

export const healthArticles: Article[] = articleSeeds.map(([title, slug, category, authorId], index) => ({
  id: `health-article-${String(index + 1).padStart(3, "0")}`,
  slug,
  title,
  excerpt: `Informasi umum tentang ${title.toLowerCase()} untuk membantu memahami kesehatan sehari-hari.`,
  content: `Artikel ini membahas ${title.toLowerCase()} dengan bahasa yang mudah dipahami.`,
  featuredImage: image(title),
  categoryId: healthCategories.find((item) => item.name === category)?.id || "",
  authorId,
  tags: [category.toLowerCase(), "kesehatan"],
  publishedAt: "2026-08-10",
  updatedAt: "2026-08-10",
  readingTime: 5,
  status: "published" as const,
}));
