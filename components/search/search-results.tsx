import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SearchResult } from "@/models/search";

export function SearchResults({ results }: { results: SearchResult[] }) {
  return <div className="grid gap-4">{results.map((result) => <Card key={`${result.type}-${result.id}`} className="shadow-none"><CardHeader><Badge variant="outline" className="w-fit">{result.type}</Badge><CardTitle className="text-xl"><Link href={result.href} className="hover:text-primary">{result.title}</Link></CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{result.description}</p>{result.category && <p className="mt-2 text-sm text-muted-foreground">{result.category}</p>}</CardContent></Card>)}</div>;
}
