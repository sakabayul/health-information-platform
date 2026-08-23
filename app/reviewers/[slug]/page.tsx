import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/article/article-card";
import { Container } from "@/components/shared/container";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getArticles } from "@/services/article.service";
import { getReviewerBySlug } from "@/services/reviewer.service";

export default async function ReviewerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [reviewer, articles] = await Promise.all([getReviewerBySlug(slug), getArticles()]);
  if (!reviewer) notFound();
  const reviewedArticles = articles.filter((article) => article.reviewerId === reviewer.id);
  return <Container className="py-12"><Card className="mx-auto max-w-3xl shadow-none"><CardHeader className="flex flex-row items-center gap-4"><Avatar className="size-16"><AvatarFallback>{reviewer.name.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar><div><CardTitle className="text-2xl">{reviewer.name}</CardTitle><Badge variant="secondary" className="mt-2">{reviewer.title}</Badge></div></CardHeader><CardContent className="space-y-3 leading-7 text-muted-foreground"><p>{reviewer.bio}</p>{reviewer.specialization && <p><strong className="text-foreground">Specialization:</strong> {reviewer.specialization}</p>}</CardContent></Card><section className="mx-auto mt-12 max-w-5xl"><h1 className="text-2xl font-semibold">Reviewed articles</h1><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{reviewedArticles.map((article) => <ArticleCard key={article.id} article={article} authorName="Medical review" />)}</div></section></Container>;
}
