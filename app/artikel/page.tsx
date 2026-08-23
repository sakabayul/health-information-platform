import { ArticleExplorer } from "@/components/article/article-explorer";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { getCategories } from "@/services/category.service";
import { getArticles } from "@/services/article.service";
import { getAuthors } from "@/services/author.service";

export default async function ArticlesPage() {
  const [articles, categories, authors] = await Promise.all([getArticles(), getCategories(), getAuthors()]);
  return <><PageHeader><Container><p className="text-sm font-medium text-primary">Health Platform</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Artikel kesehatan</h1><p className="mt-4 max-w-2xl text-muted-foreground">Bacaan terstruktur untuk membantu kamu memahami kesehatan sehari-hari.</p></Container></PageHeader><Container className="py-12"><ArticleExplorer articles={articles} categories={categories} authorNames={new Map(authors.map((author) => [author.id, author.name]))} /></Container></>;
}
