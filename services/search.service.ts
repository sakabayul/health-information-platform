import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { diseases } from "@/data/diseases";
import { symptoms } from "@/data/symptoms";
import type { SearchResult } from "@/models/search";

export async function searchContent(query: string): Promise<SearchResult[]> {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return [];
  const matches = (title: string, description: string, tags = "") => `${title} ${description} ${tags}`.toLowerCase().includes(normalizedQuery);
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

  return [
    ...articles.filter((article) => article.status === "published" && matches(article.title, article.excerpt, article.tags.join(" "))).map((article) => ({ id: article.id, type: "ARTICLE" as const, title: article.title, description: article.excerpt, href: `/artikel/${article.slug}`, category: categoryNames.get(article.categoryId) })),
    ...diseases.filter((disease) => matches(disease.name, disease.shortDescription)).map((disease) => ({ id: disease.id, type: "DISEASE" as const, title: disease.name, description: disease.shortDescription, href: `/penyakit/${disease.slug}` })),
    ...symptoms.filter((symptom) => matches(symptom.name, symptom.description)).map((symptom) => ({ id: symptom.id, type: "SYMPTOM" as const, title: symptom.name, description: symptom.description, href: `/gejala/${symptom.slug}` })),
    ...categories.filter((category) => matches(category.name, category.description)).map((category) => ({ id: category.id, type: "CATEGORY" as const, title: category.name, description: category.description, href: `/kategori/${category.slug}` })),
  ];
}
