import type { Article } from "@/models/article";

const image = (alt: string) => ({ url: "/images/health-placeholder.svg", alt });

export const articles: Article[] = [
  ["tanda-tubuh-butuh-istirahat", "Mengenali tanda tubuh membutuhkan istirahat", "category-lifestyle", "author-001", "reviewer-001", "Lifestyle"],
  ["pola-makan-seimbang", "Cara membangun pola makan yang seimbang", "category-nutrition", "author-003", "reviewer-002", "Nutrisi"],
  ["tidur-dan-kesehatan", "Mengapa tidur berpengaruh pada kesehatan", "category-sleep", "author-002", "reviewer-001", "Tidur"],
  ["mengelola-stres-harian", "Langkah sederhana untuk mengelola stres harian", "category-mental", "author-001", "reviewer-001", "Mental"],
  ["serat-untuk-pencernaan", "Peran serat untuk kesehatan pencernaan", "category-digestive", "author-003", "reviewer-002", "Pencernaan"],
  ["kebiasaan-baik-jantung", "Kebiasaan yang mendukung kesehatan jantung", "category-heart", "author-002", "reviewer-001", "Jantung"],
  ["mengenal-dehidrasi", "Mengenal tanda dan pencegahan dehidrasi", "category-lifestyle", "author-001", "reviewer-001", "Lifestyle"],
  ["sarapan-dan-energi", "Hubungan sarapan dengan energi harian", "category-nutrition", "author-003", "reviewer-002", "Nutrisi"],
  ["rutinitas-sebelum-tidur", "Membangun rutinitas sebelum tidur", "category-sleep", "author-002", "reviewer-001", "Tidur"],
  ["jeda-digital", "Mengapa jeda dari layar dapat membantu pikiran", "category-mental", "author-001", "reviewer-001", "Mental"],
  ["kenali-pola-pencernaan", "Mengenali pola pencernaan yang berubah", "category-digestive", "author-003", "reviewer-002", "Pencernaan"],
  ["aktivitas-fisik-ringan", "Memulai aktivitas fisik ringan dengan konsisten", "category-heart", "author-002", "reviewer-001", "Jantung"],
].map(([slug, title, categoryId, authorId, reviewerId, tag], index) => ({
  id: `article-${String(index + 1).padStart(3, "0")}`,
  slug,
  title,
  excerpt: `Informasi umum tentang ${title.toLowerCase()} untuk membantu memahami kesehatan sehari-hari.`,
  content: `Artikel ini membahas ${title.toLowerCase()} dengan bahasa yang mudah dipahami.`,
  featuredImage: image(title),
  categoryId,
  authorId,
  reviewerId,
  tags: [tag.toLowerCase(), "kesehatan"],
  publishedAt: "2026-08-01",
  updatedAt: "2026-08-10",
  readingTime: 5,
  status: "published" as const,
}));
