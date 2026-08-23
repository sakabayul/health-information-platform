import Link from "next/link";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import type { Category } from "@/models/category";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Card className="border-border shadow-none transition-colors hover:border-primary">
      <CardHeader>
        <CardTitle className="text-base">
          <Link
            href={`/kategori/${category.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {category.name}
          </Link>
        </CardTitle>
      </CardHeader>
    </Card>
  );
}
