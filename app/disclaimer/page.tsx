import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = { title: "Disclaimer | HealthPlatform", description: "Disclaimer medis HealthPlatform.", alternates: { canonical: "/disclaimer" } };

export default function DisclaimerPage() {
  return <LegalPage title="Medical Disclaimer" description="Hal penting yang perlu dipahami sebelum menggunakan informasi di platform."><ul className="list-disc space-y-3 pl-6"><li>HealthPlatform bukan pengganti dokter atau tenaga medis profesional.</li><li>HealthPlatform bukan alat diagnosis dan tidak menentukan kondisi pengguna.</li><li>HealthPlatform bukan layanan emergency. Hubungi layanan darurat setempat bila diperlukan.</li><li>Informasi dapat berubah dan tidak selalu mencakup seluruh kondisi individual.</li><li>Konsultasikan kebutuhan medis personal dengan profesional kesehatan.</li></ul></LegalPage>;
}
