import { Inbox } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function EmptyState({ title = "Belum ada informasi", description = "Coba kembali lagi nanti." }: { title?: string; description?: string }) {
  return <Alert><Inbox /><AlertTitle>{title}</AlertTitle><AlertDescription>{description}</AlertDescription></Alert>;
}
