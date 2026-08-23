import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Symptom } from "@/models/symptom";

export function SymptomCard({ symptom }: { symptom: Symptom }) {
  return <Card className="shadow-none"><CardHeader><CardTitle className="text-lg">{symptom.name}</CardTitle><CardDescription>{symptom.description}</CardDescription><Button asChild variant="link" className="h-auto justify-start px-0"><Link href={`/gejala/${symptom.slug}`}>Pelajari</Link></Button></CardHeader></Card>;
}
