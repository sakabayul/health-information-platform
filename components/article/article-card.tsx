import Link from "next/link";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Article } from "@/models/article";

export function ArticleCard({
  article,
  authorName,
  categoryName,
}: {
  article: Article;
  authorName?: string;
  categoryName?: string;
}) {
  const updatedDate = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
  }).format(new Date(article.updatedAt));

  return (
    <Card className="overflow-hidden pt-0 border-border shadow-none">
      <div className="relative h-32">
        <Image
          src={article.featuredImage.url}
          alt={article.featuredImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <CardHeader>
        <Badge variant="outline" className="w-fit">
          {categoryName ?? article.tags[0]}
        </Badge>
        <CardTitle className="mt-2 leading-6">{article.title}</CardTitle>
        <CardDescription>{article.excerpt}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-3">
        <div className="text-xs leading-5 text-muted-foreground">
          <p>{authorName ?? "Health Platform"}</p>
          <p>
            {article.readingTime} menit · Diperbarui {updatedDate}
          </p>
        </div>
        <Button asChild variant="link" className="h-auto shrink-0 px-0">
          <Link href={`/artikel/${article.slug}`}>Baca</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
