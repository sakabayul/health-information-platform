import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MedicalReviewer } from "@/models/reviewer";

export function ReviewerCard({ reviewer }: { reviewer: MedicalReviewer }) {
  return <Card className="shadow-none"><CardHeader><CardTitle className="text-base">{reviewer.name}</CardTitle><Badge variant="secondary" className="w-fit">{reviewer.title}</Badge></CardHeader><CardContent className="text-sm text-muted-foreground">{reviewer.specialization ?? "Medical reviewer"}</CardContent></Card>;
}
