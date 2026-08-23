import { articles } from "@/data/articles";
import { authors } from "@/data/authors";
import { categories } from "@/data/categories";
import { reviewers } from "@/data/reviewers";
import type { Article } from "@/models/article";
import { healthArticles } from "@/data/health";


export interface ArticleDetail extends Article {
  category: (typeof categories)[number];
  author: (typeof authors)[number];
  reviewer?: (typeof reviewers)[number];
  relatedArticles: Article[];
}

export async function getArticles(): Promise<Article[]> {
  return [...articles, ...healthArticles].filter((article) => article.status === "published");
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return (await getArticles()).find((article) => article.slug === slug) ?? null;
}

export async function getFeaturedArticles(limit = 3): Promise<Article[]> {
  return (await getArticles()).slice(0, limit);
}

export async function getRelatedArticles(articleId: string): Promise<Article[]> {
  return (await getArticles()).filter((article) => article.id !== articleId).slice(0, 3);
}

export async function getArticleDetail(slug: string): Promise<ArticleDetail | null> {
  const article = await getArticleBySlug(slug);
  if (!article) return null;

  const author = authors.find((item) => item.id === article.authorId);
  const category = categories.find((item) => item.id === article.categoryId);
  if (!author || !category) return null;

  return {
    ...article,
    category,
    author,
    reviewer: reviewers.find((item) => item.id === article.reviewerId),
    relatedArticles: await getRelatedArticles(article.id),
  };
}
