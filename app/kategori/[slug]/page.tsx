import { ArticleCard } from "@/components/article/article-card";
import type { Metadata } from "next";
import { CategoryCard } from "@/components/category/category-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { getArticles } from "@/services/article.service";
import { getCategories, getCategoryBySlug } from "@/services/category.service";
import { getAuthors } from "@/services/author.service";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Kategori tidak ditemukan | HealthPlatform" };
  return { title: `${category.name} | HealthPlatform`, description: category.description, alternates: { canonical: `/kategori/${category.slug}` } };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [category, categories, articles, authors] = await Promise.all([getCategoryBySlug(slug), getCategories(), getArticles(), getAuthors()]);
  if (!category) notFound();
  const categoryArticles = articles.filter((article) => article.categoryId === category.id);
  const authorNames = new Map(authors.map((author) => [author.id, author.name]));
  const relatedCategories = categories.filter((item) => item.id !== category.id).slice(0, 3);
  return <div><Container className="py-8"><Breadcrumbs items={[{ label: "Beranda", href: "/" }, { label: "Kategori", href: "/" }, { label: category.name }]} /><div className="py-12"><p className="text-sm font-medium text-primary">Kategori</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">{category.name}</h1><p className="mt-4 max-w-2xl text-lg text-muted-foreground">{category.description}</p></div><section><h2 className="text-2xl font-semibold">Featured Article</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{categoryArticles.slice(0, 1).map((article) => <ArticleCard key={article.id} article={article} authorName={authorNames.get(article.authorId)} categoryName={category.name} />)}</div></section><section className="mt-12"><h2 className="text-2xl font-semibold">Latest Articles</h2><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{categoryArticles.slice(1).map((article) => <ArticleCard key={article.id} article={article} authorName={authorNames.get(article.authorId)} categoryName={category.name} />)}</div></section><section className="mt-12"><h2 className="text-2xl font-semibold">Related Categories</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{relatedCategories.map((item) => <CategoryCard key={item.id} category={item} />)}</div></section></Container></div>;
}
