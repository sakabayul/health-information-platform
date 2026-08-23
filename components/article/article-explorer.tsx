"use client";

import { useState } from "react";

import { ArticleCard } from "@/components/article/article-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Article } from "@/models/article";
import type { Category } from "@/models/category";

const filters = [
  "Semua",
  "Mental",
  "Nutrisi",
  "Lifestyle",
  "Penyakit",
  "Fitness",
];

export function ArticleExplorer({
  articles,
  categories,
  authorNames,
}: {
  articles: Article[];
  categories: Category[];
  authorNames: Map<string, string>;
}) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [visibleCount, setVisibleCount] = useState(6);
  const categoryNames = new Map(
    categories.map((category) => [category.id, category.name]),
  );
  const filteredArticles = articles.filter((article) => {
    const categoryName = categoryNames.get(article.categoryId) ?? "";
    const matchesQuery =
      `${article.title} ${article.excerpt} ${article.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase());
    const matchesFilter =
      activeFilter === "Semua" ||
      categoryName.toLowerCase().includes(activeFilter.toLowerCase()) ||
      (activeFilter === "Lifestyle" && categoryName === "Gaya Hidup") ||
      (activeFilter === "Fitness" && categoryName === "Gaya Hidup");
    return matchesQuery && matchesFilter;
  });
  const visibleArticles = filteredArticles.slice(0, visibleCount);
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari artikel kesehatan..."
          aria-label="Cari artikel"
        />
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              type="button"
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => {
                setActiveFilter(filter);
                setVisibleCount(6);
              }}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>
      {visibleArticles.length ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                categoryName={categoryNames.get(article.categoryId)}
                authorName={authorNames.get(article.authorId)}
              />
            ))}
          </div>
          {visibleCount < filteredArticles.length && (
            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={() => setVisibleCount((count) => count + 6)}
              >
                Muat lebih banyak
              </Button>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          title="Artikel tidak ditemukan"
          description="Coba kata kunci atau kategori lain."
        />
      )}
    </div>
  );
}
