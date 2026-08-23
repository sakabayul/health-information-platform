import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ErrorState({ description = "Informasi tidak dapat dimuat saat ini." }: { description?: string }) {
  return <Alert variant="destructive"><AlertCircle /><AlertTitle>Terjadi kesalahan</AlertTitle><AlertDescription>{description}</AlertDescription></Alert>;
}
