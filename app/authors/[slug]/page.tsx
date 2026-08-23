import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/article/article-card";
import { Container } from "@/components/shared/container";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthorBySlug } from "@/services/author.service";
import { getArticles } from "@/services/article.service";

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [author, articles] = await Promise.all([
    getAuthorBySlug(slug),
    getArticles(),
  ]);
  if (!author) notFound();
  const writtenArticles = articles.filter(
    (article) => article.authorId === author.id,
  );
  return (
    <Container className="py-12">
      <Card className="mx-auto max-w-3xl shadow-none">
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="size-16">
            <AvatarFallback>
              {author.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">{author.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{author.role}</p>
          </div>
        </CardHeader>
        <CardContent className="leading-7 text-muted-foreground">
          {author.bio}
        </CardContent>
      </Card>
      <section className="mx-auto mt-12 max-w-5xl">
        <h1 className="text-2xl font-semibold">Articles written</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {writtenArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              authorName={author.name}
            />
          ))}
        </div>
      </section>
    </Container>
  );
}
