import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleCard } from "@/components/article/article-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { getArticles } from "@/services/article.service";
import { getDiseases } from "@/services/disease.service";
import { getSymptomBySlug } from "@/services/symptom.service";
import { getAuthors } from "@/services/author.service";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const symptom = await getSymptomBySlug(slug);
  if (!symptom) return { title: "Gejala tidak ditemukan | HealthPlatform" };
  return {
    title: `${symptom.name} | HealthPlatform`,
    description: symptom.description,
    alternates: { canonical: `/gejala/${symptom.slug}` },
  };
}

export default async function SymptomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [symptom, diseases, articles, authors] = await Promise.all([
    getSymptomBySlug(slug),
    getDiseases(),
    getArticles(),
    getAuthors(),
  ]);
  if (!symptom) notFound();
  const relatedDiseases = diseases.filter((disease) =>
    symptom.relatedDiseaseIds.includes(disease.id),
  );
  const relatedArticles = articles.filter((article) =>
    symptom.relatedArticleIds.includes(article.id),
  );
  const authorNames = new Map(
    authors.map((author) => [author.id, author.name]),
  );

  return (
    <article>
      <Container className="py-8">
        <Breadcrumbs
          items={[
            { label: "Beranda", href: "/" },
            { label: "Gejala", href: "/gejala" },
            { label: symptom.name },
          ]}
        />
        <div className="mx-auto mt-10 max-w-4xl">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {symptom.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-muted-foreground">
            {symptom.description}
          </p>
          <div className="mt-10 space-y-8">
            <Card className="shadow-none">
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent className="leading-7 text-muted-foreground">
                Gejala dapat memiliki banyak penyebab dan perlu dipahami bersama
                konteks kondisi seseorang.
              </CardContent>
            </Card>
            <section>
              <h2 className="text-2xl font-semibold">Common Causes</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">
                {symptom.commonCauses.map((cause) => (
                  <li key={cause}>{cause}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Related Symptoms</h2>
              <p className="mt-3 text-muted-foreground">
                Gejala lain dapat muncul bersamaan dan perlu diamati secara
                menyeluruh.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Warning Signs</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">
                {symptom.warningSigns.map((sign) => (
                  <li key={sign}>{sign}</li>
                ))}
              </ul>
            </section>
            <Alert>
              <AlertTitle>When to Seek Medical Help</AlertTitle>
              <AlertDescription>
                Cari bantuan medis jika keluhan berat, memburuk, menetap, atau
                mengganggu aktivitas sehari-hari.
              </AlertDescription>
            </Alert>
            <section>
              <h2 className="text-2xl font-semibold">Related Diseases</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {relatedDiseases.map((disease) => (
                  <a
                    key={disease.id}
                    href={`/penyakit/${disease.slug}`}
                    className="rounded-md border px-3 py-2 text-sm hover:bg-muted"
                  >
                    {disease.name}
                  </a>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Related Articles</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {relatedArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    authorName={authorNames.get(article.authorId)}
                  />
                ))}
              </div>
            </section>
          </div>
          <p className="mt-12 border-t pt-6 text-sm leading-6 text-muted-foreground">
            Informasi ini bersifat edukasi dan bukan pengganti konsultasi dengan
            tenaga medis profesional.
          </p>
        </div>
      </Container>
    </article>
  );
}
