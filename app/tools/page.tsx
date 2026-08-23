import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { HealthTools } from "@/components/health-tools/health-tools";

export default function ToolsPage() {
  return <><PageHeader><Container><p className="text-sm font-medium text-primary">Health Platform</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Tools Kesehatan</h1><p className="mt-4 max-w-2xl text-muted-foreground">Gunakan kalkulator sederhana untuk mendapatkan estimasi awal. Hasil bukan diagnosis atau rekomendasi medis personal.</p></Container></PageHeader><Container className="py-12"><HealthTools /></Container></>;
}
