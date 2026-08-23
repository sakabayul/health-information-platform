import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArticleCard } from "@/components/article/article-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { getArticles } from "@/services/article.service";
import { getAuthors } from "@/services/author.service";
import { getDiseaseBySlug } from "@/services/disease.service";
import { notFound } from "next/navigation";

function DetailSection({ title, content }: { title: string; content?: string }) {
  if (!content) return null;
  return <section><h2 className="text-2xl font-semibold">{title}</h2><p className="mt-3 leading-8 text-muted-foreground">{content}</p></section>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const disease = await getDiseaseBySlug(slug);
  if (!disease) return { title: "Penyakit tidak ditemukan | HealthPlatform" };
  return { title: `${disease.name} | HealthPlatform`, description: disease.shortDescription, alternates: { canonical: `/penyakit/${disease.slug}` }, openGraph: { type: "article", title: disease.name, description: disease.shortDescription } };
}

export default async function DiseaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [disease, articles, authors] = await Promise.all([getDiseaseBySlug(slug), getArticles(), getAuthors()]);
  if (!disease) notFound();
  const relatedArticles = articles.filter((article) => disease.relatedArticleIds.includes(article.id));
  const authorNames = new Map(authors.map((author) => [author.id, author.name]));

  return <article><Container className="py-8"><Breadcrumbs items={[{ label: "Beranda", href: "/" }, { label: "Penyakit", href: "/penyakit" }, { label: disease.name }]} /><div className="mx-auto mt-10 max-w-4xl"><Badge variant="secondary">Informasi kondisi</Badge><h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{disease.name}</h1><p className="mt-5 max-w-3xl text-xl leading-8 text-muted-foreground">{disease.shortDescription}</p><Alert className="mt-8"><AlertTitle>Catatan penting</AlertTitle><AlertDescription>Informasi mengenai kondisi ini bersifat edukasi dan tidak menentukan diagnosis terhadap pengguna.</AlertDescription></Alert><div className="mt-10 grid gap-8 md:grid-cols-2"><Card className="shadow-none"><CardHeader><CardTitle>Overview</CardTitle></CardHeader><CardContent className="leading-7 text-muted-foreground">{disease.description}</CardContent></Card><Card className="shadow-none"><CardHeader><CardTitle>Gejala yang umum dibahas</CardTitle></CardHeader><CardContent><ul className="list-disc space-y-2 pl-5 text-muted-foreground">{disease.symptoms.map((symptom) => <li key={symptom}>{symptom}</li>)}</ul></CardContent></Card></div><div className="mt-12 space-y-10"><DetailSection title="Penyebab" content={disease.causes.join("; ")} /><DetailSection title="Faktor risiko" content={disease.riskFactors.join("; ")} /><DetailSection title="Diagnosis" content={disease.diagnosis} /><DetailSection title="Penanganan" content={disease.treatment} /><DetailSection title="Pencegahan" content={disease.prevention} /><section><h2 className="text-2xl font-semibold">Tanda peringatan</h2><ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">{(disease.warningSigns ?? []).map((sign) => <li key={sign}>{sign}</li>)}</ul></section><section><h2 className="text-2xl font-semibold">Artikel terkait</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{relatedArticles.map((article) => <ArticleCard key={article.id} article={article} authorName={authorNames.get(article.authorId)} />)}</div></section></div><p className="mt-12 border-t pt-6 text-sm leading-6 text-muted-foreground">Informasi ini bukan pengganti konsultasi dokter dan bukan layanan darurat. Untuk kebutuhan medis personal, konsultasikan dengan tenaga medis profesional.</p></div></Container></article>;
}
