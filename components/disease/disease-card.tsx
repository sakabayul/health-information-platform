import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Disease } from "@/models/disease";

export function DiseaseCard({ disease }: { disease: Disease }) {
  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle className="text-lg">{disease.name}</CardTitle>
        <CardDescription>{disease.shortDescription}</CardDescription>
        <Button asChild variant="link" className="h-auto justify-start px-0">
          <Link href={`/penyakit/${disease.slug}`}>Pelajari</Link>
        </Button>
      </CardHeader>
    </Card>
  );
}
