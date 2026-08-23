import { SymptomExplorer } from "@/components/symptom/symptom-explorer";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { getSymptoms } from "@/services/symptom.service";

export default async function SymptomsPage() {
  const symptoms = await getSymptoms();
  return <><PageHeader><Container><p className="text-sm font-medium text-primary">Health Platform</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Gejala</h1><p className="mt-4 max-w-2xl text-muted-foreground">Kenali gejala umum dan pahami kapan perlu mencari bantuan medis.</p></Container></PageHeader><Container className="py-12"><SymptomExplorer symptoms={symptoms} /></Container></>;
}
