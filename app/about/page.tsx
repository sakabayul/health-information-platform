import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthors } from "@/services/author.service";
import { getReviewers } from "@/services/reviewer.service";

const sections = [
  ["Mission", "Membantu pengguna menemukan dan memahami informasi kesehatan yang jelas, terstruktur, dan dapat dipercaya."],
  ["Vision", "Menjadi ruang informasi kesehatan digital yang transparan dan mudah diakses oleh semua orang."],
  ["Editorial Policy", "Konten ditulis dengan bahasa sederhana, mencantumkan tanggal pembaruan, dan mengutamakan sumber yang dapat ditelusuri."],
  ["Medical Review", "Konten tertentu ditinjau oleh profesional kesehatan untuk membantu menjaga akurasi dan konteks informasi."],
  ["Sources", "Kami memilih sumber yang relevan dan kredibel. Informasi di platform ini tetap bersifat edukasi, bukan diagnosis."],
];

export default async function AboutPage() {
  const [authors, reviewers] = await Promise.all([getAuthors(), getReviewers()]);
  return <><PageHeader><Container><p className="text-sm font-medium text-primary">Health Platform</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Tentang kami</h1><p className="mt-4 max-w-2xl text-muted-foreground">Membangun pemahaman kesehatan yang lebih baik melalui informasi yang jernih.</p></Container></PageHeader><Container className="py-12"><div className="grid gap-4 md:grid-cols-2">{sections.map(([title, text]) => <Card key={title} className="shadow-none"><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent className="leading-7 text-muted-foreground">{text}</CardContent></Card>)}</div><section className="mt-12"><h2 className="text-2xl font-semibold">Team</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{[...authors, ...reviewers].map((person) => <Card key={person.id} className="shadow-none"><CardHeader><CardTitle>{person.name}</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">{"role" in person ? person.role : `${person.title}${person.specialization ? ` · ${person.specialization}` : ""}`}</CardContent></Card>)}</div></section></Container></>;
}
