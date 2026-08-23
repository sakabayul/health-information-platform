import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = { title: "Privacy | HealthPlatform", description: "Kebijakan privasi HealthPlatform.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <LegalPage title="Privacy" description="Cara kami memperlakukan informasi saat kamu menggunakan platform."><section><h2 className="text-2xl font-semibold text-foreground">Data yang dikumpulkan</h2><p className="mt-3">MVP ini tidak memerlukan akun dan tidak menyimpan informasi kesehatan personal. Form kontak menggunakan mock submit untuk kebutuhan pengembangan.</p></section><section><h2 className="text-2xl font-semibold text-foreground">Penggunaan informasi</h2><p className="mt-3">Informasi yang dikirim melalui form kontak belum diteruskan ke backend atau layanan pihak ketiga.</p></section><section><h2 className="text-2xl font-semibold text-foreground">Perubahan kebijakan</h2><p className="mt-3">Kebijakan ini dapat diperbarui ketika fitur dan infrastruktur platform berkembang.</p></section></LegalPage>;
}
