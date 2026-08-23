import type { Category } from "@/models/category";

export const categories: Category[] = [
  { id: "category-mental", name: "Kesehatan Mental", slug: "kesehatan-mental", description: "Panduan memahami dan merawat kesehatan mental." },
  { id: "category-nutrition", name: "Nutrisi", slug: "nutrisi", description: "Informasi pola makan dan nutrisi seimbang." },
  { id: "category-lifestyle", name: "Gaya Hidup", slug: "gaya-hidup", description: "Kebiasaan sederhana untuk hidup lebih sehat." },
  { id: "category-heart", name: "Kesehatan Jantung", slug: "kesehatan-jantung", description: "Mengenal faktor yang mendukung kesehatan jantung." },
  { id: "category-digestive", name: "Pencernaan", slug: "pencernaan", description: "Informasi umum tentang sistem pencernaan." },
  { id: "category-sleep", name: "Tidur", slug: "tidur", description: "Memahami tidur dan pemulihan tubuh." },
];
