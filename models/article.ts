import type { ImageAsset } from "@/models/common";

export interface ArticleSection {
  id: string;
  type: "paragraph" | "heading" | "list" | "quote" | "warning";
  content: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  contentSections?: ArticleSection[];
  featuredImage: ImageAsset;
  categoryId?: string;
  authorId?: string;
  reviewerId?: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  status: "draft" | "published";
}
