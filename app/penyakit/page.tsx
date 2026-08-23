import { DiseaseExplorer } from "@/components/disease/disease-explorer";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { getDiseases } from "@/services/disease.service";

export default async function DiseasesPage() {
  const diseases = await getDiseases();
  return <><PageHeader><Container><p className="text-sm font-medium text-primary">Health Platform</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Penyakit</h1><p className="mt-4 max-w-2xl text-muted-foreground">Informasi umum mengenai kondisi kesehatan, gejala, dan hal yang perlu dipahami.</p></Container></PageHeader><Container className="py-12"><DiseaseExplorer diseases={diseases} /></Container></>;
}
