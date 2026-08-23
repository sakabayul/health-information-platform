import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "FAQ | HealthPlatform",
  description: "Jawaban atas pertanyaan umum tentang HealthPlatform, konten, review medis, privasi, dan tools.",
  alternates: { canonical: "/faq" },
};

const faqGroups = {
  general: [["Apa itu HealthPlatform?", "HealthPlatform adalah platform informasi kesehatan untuk membantu pengguna memahami topik kesehatan dengan lebih jelas."], ["Apakah HealthPlatform dapat mendiagnosis saya?", "Tidak. Platform ini bukan alat diagnosis dan tidak menggantikan konsultasi dengan dokter."]],
  content: [["Bagaimana konten dibuat?", "Konten disusun dengan bahasa sederhana, struktur yang jelas, dan tanggal pembaruan yang transparan."], ["Apakah informasi di sini selalu terbaru?", "Kami menampilkan tanggal pembaruan. Informasi dapat berubah dan tetap perlu dikonfirmasi dengan tenaga kesehatan."]],
  review: [["Apa itu medical review?", "Medical review adalah proses peninjauan konten oleh profesional kesehatan bila tersedia."], ["Apakah semua artikel memiliki reviewer?", "Tidak semua artikel memiliki reviewer. Status peninjauan ditampilkan pada halaman artikel."]],
  privacy: [["Apakah platform menyimpan data kesehatan saya?", "MVP ini tidak meminta atau menyimpan informasi kesehatan personal pengguna."], ["Bagaimana data formulir kontak digunakan?", "Form kontak saat ini hanya menggunakan mock submit dan tidak menyimpan data ke backend."]],
  tools: [["Apakah hasil kalkulator merupakan rekomendasi medis?", "Tidak. Semua hasil kalkulator adalah estimasi edukasi, bukan rekomendasi medis personal."], ["Kapan saya perlu mencari bantuan medis?", "Cari bantuan profesional jika keluhan berat, memburuk, menetap, atau mengkhawatirkan."]],
} as const;

function Questions({ questions }: { questions: readonly (readonly [string, string])[] }) {
  return <Accordion type="single" collapsible className="w-full">{questions.map(([question, answer], index) => <AccordionItem key={question} value={`item-${index}`}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent className="leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion>;
}

export default function FaqPage() {
  return <><PageHeader><Container><p className="text-sm font-medium text-primary">Health Platform</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">FAQ</h1><p className="mt-4 max-w-2xl text-muted-foreground">Jawaban singkat tentang platform dan informasi kesehatan kami.</p></Container></PageHeader><Container className="py-12"><Tabs defaultValue="general" className="mx-auto max-w-3xl"><TabsList className="grid h-auto w-full grid-cols-2 md:grid-cols-5"><TabsTrigger value="general">General</TabsTrigger><TabsTrigger value="content">Content</TabsTrigger><TabsTrigger value="review">Medical Review</TabsTrigger><TabsTrigger value="privacy">Privacy</TabsTrigger><TabsTrigger value="tools">Tools</TabsTrigger></TabsList>{Object.entries(faqGroups).map(([group, questions]) => <TabsContent key={group} value={group}><Questions questions={questions} /></TabsContent>)}</Tabs></Container></>;
}
