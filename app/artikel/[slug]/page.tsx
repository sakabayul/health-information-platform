import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleCard } from "@/components/article/article-card";
import { Container } from "@/components/shared/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { getArticleDetail } from "@/services/article.service";
import { getAuthors } from "@/services/author.service";
import { formatDate } from "@/lib/format-date";
import { notFound } from "next/navigation";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleDetail(slug);
  if (!article) return { title: "Artikel tidak ditemukan | HealthPlatform" };
  return {
    title: `${article.title} | HealthPlatform`,
    description: article.excerpt,
    alternates: { canonical: `/artikel/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, authors] = await Promise.all([
    getArticleDetail(slug),
    getAuthors(),
  ]);
  if (!article) notFound();
  const authorNames = new Map(
    authors.map((author) => [author.id, author.name]),
  );

  return (
    <article>
      <Container className="py-8">
        <Breadcrumbs
          items={[
            { label: "Beranda", href: "/" },
            { label: "Artikel", href: "/artikel" },
            { label: article.title },
          ]}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Badge>{article.category.name}</Badge>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-xl leading-8 text-muted-foreground">
            {article.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>Ditulis oleh {article.author.name}</span>
            {article.reviewer && <span>Ditinjau {article.reviewer.name}</span>}
            <span>Diterbitkan {formatDate(article.publishedAt)}</span>
            <span>Diperbarui {formatDate(article.updatedAt)}</span>
            <span>{article.readingTime} menit membaca</span>
          </div>
          <div className="relative mt-10 min-h-64 overflow-hidden rounded-lg">
            <Image
              src={article.featuredImage.url}
              alt={article.featuredImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[180px_1fr]">
            <Card className="h-fit shadow-none">
              <CardHeader>
                <CardTitle className="text-sm">Daftar isi</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ol className="space-y-2">
                  <li>Gambaran umum</li>
                  <li>Hal yang perlu dipahami</li>
                  <li>Kapan mencari bantuan</li>
                </ol>
              </CardContent>
            </Card>
            <div className="space-y-6 text-base leading-8">
              <h2 className="text-2xl font-semibold">Gambaran umum</h2>
              <p>{article.content}</p>
              <h2 className="text-2xl font-semibold">
                Hal yang perlu dipahami
              </h2>
              <p>
                Setiap orang dapat memiliki kondisi dan kebutuhan yang berbeda.
                Gunakan informasi ini sebagai bahan edukasi dan diskusikan
                pertanyaan personal dengan tenaga medis.
              </p>
              <Alert>
                <AlertTitle>Perhatian</AlertTitle>
                <AlertDescription>
                  Jika keluhan terasa berat, memburuk, atau mengkhawatirkan,
                  cari bantuan medis yang sesuai.
                </AlertDescription>
              </Alert>
              <h2 className="text-2xl font-semibold">Medical review</h2>
              <p>
                {article.reviewer
                  ? `Artikel ini ditinjau oleh ${article.reviewer.name}, ${article.reviewer.title}.`
                  : "Artikel ini belum memiliki medical reviewer."}
              </p>
              <Card className="shadow-none">
                <CardHeader>
                  <CardTitle className="text-base">Sumber</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-muted-foreground">
                  Informasi pada halaman ini disusun dari sumber kesehatan umum
                  dan akan dilengkapi dengan referensi yang dapat ditelusuri.
                </CardContent>
              </Card>
              <p className="border-t pt-6 text-sm leading-6 text-muted-foreground">
                Informasi di halaman ini ditujukan untuk tujuan edukasi dan
                tidak menggantikan konsultasi dengan tenaga medis profesional.
              </p>
            </div>
          </div>
        </div>
      </Container>
      <section className="border-t bg-muted/30">
        <Container className="py-12">
          <h2 className="text-2xl font-semibold">Artikel terkait</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {article.relatedArticles.map((related) => (
              <ArticleCard
                key={related.id}
                article={related}
                authorName={authorNames.get(related.authorId)}
              />
            ))}
          </div>
        </Container>
      </section>
    </article>
  );
}
