import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Memuat konten"><Skeleton className="h-36" /><Skeleton className="h-36" /><Skeleton className="h-36" /></div>;
}
