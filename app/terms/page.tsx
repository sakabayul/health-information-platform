import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = { title: "Terms | HealthPlatform", description: "Ketentuan penggunaan HealthPlatform.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <LegalPage title="Terms" description="Ketentuan dasar penggunaan informasi dan tools di HealthPlatform."><section><h2 className="text-2xl font-semibold text-foreground">Penggunaan platform</h2><p className="mt-3">Gunakan konten untuk tujuan edukasi dan jangan menjadikannya sebagai satu-satunya dasar keputusan medis personal.</p></section><section><h2 className="text-2xl font-semibold text-foreground">Batasan tanggung jawab</h2><p className="mt-3">HealthPlatform bukan layanan diagnosis, emergency, konsultasi real-time, atau pengganti tenaga kesehatan.</p></section><section><h2 className="text-2xl font-semibold text-foreground">Perubahan layanan</h2><p className="mt-3">Konten, fitur, dan ketersediaan platform dapat berubah tanpa pemberitahuan sebelumnya.</p></section></LegalPage>;
}
