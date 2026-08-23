export type SearchResultType = "ARTICLE" | "DISEASE" | "SYMPTOM" | "CATEGORY";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  description: string;
  href: string;
  category?: string;
}
