import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/article/article-card";
import { CategoryCard } from "@/components/category/category-card";
import { HealthCta } from "@/components/health/health-cta";
import { HealthHero } from "@/components/health/health-hero";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { getAuthors } from "@/services/author.service";
import { getCategories } from "@/services/category.service";
import { getFeaturedArticles } from "@/services/article.service";

export const metadata: Metadata = {
  title: "Informasi Kesehatan | HealthPlatform",
  description:
    "Temukan informasi kesehatan yang mudah dipahami tentang penyakit, nutrisi, kesehatan mental, dan gaya hidup.",
  alternates: { canonical: "/kesehatan" },
};

export default async function HealthPage() {
  const [categories, articles, authors] = await Promise.all([
    getCategories(),
    getFeaturedArticles(6),
    getAuthors(),
  ]);

  const categoryNames = new Map(
    categories.map((category) => [category.id, category.name]),
  );
  const authorNames = new Map(
    authors.map((author) => [author.id, author.name]),
  );

  return (
    <div>
      <HealthHero />
      <Container className="py-6">
        <Breadcrumbs
          items={[{ label: "Beranda", href: "/" }, { label: "Kesehatan" }]}
        />
      </Container>
      <section>
        <Container className="py-10 md:py-14">
          <p className="text-sm font-medium text-primary">Jelajahi topik</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Kategori Kesehatan
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-muted/30">
        <Container className="py-10 md:py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-primary">Bacaan pilihan</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Artikel Terbaru
              </h2>
            </div>
            <Link
              href="/artikel"
              className="text-sm font-medium text-primary hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                authorName={authorNames.get(article.authorId)}
                categoryName={categoryNames.get(article.categoryId)}
              />
            ))}
          </div>
        </Container>
      </section>
      <HealthCta />
    </div>
  );
}
