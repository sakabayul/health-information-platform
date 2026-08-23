import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = { title: "Editorial Policy | HealthPlatform", description: "Kebijakan editorial dan medical review HealthPlatform.", alternates: { canonical: "/editorial-policy" } };

export default function EditorialPolicyPage() {
  return <LegalPage title="Editorial Policy" description="Prinsip yang kami gunakan dalam menyusun informasi kesehatan."><section><h2 className="text-2xl font-semibold text-foreground">Clarity first</h2><p className="mt-3">Kami menggunakan bahasa yang mudah dipahami, struktur yang jelas, dan menyampaikan batasan informasi secara terbuka.</p></section><section><h2 className="text-2xl font-semibold text-foreground">Medical review</h2><p className="mt-3">Konten tertentu dapat ditinjau oleh profesional kesehatan. Nama reviewer dan waktu pembaruan ditampilkan bila tersedia.</p></section><section><h2 className="text-2xl font-semibold text-foreground">Sources and updates</h2><p className="mt-3">Sumber dipilih berdasarkan relevansi dan kredibilitas. Konten dapat diperbarui ketika informasi atau rekomendasi berubah.</p></section></LegalPage>;
}
