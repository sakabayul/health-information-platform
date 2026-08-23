import { ArrowRight, HeartPulse, Moon, Search, ShieldCheck, Sparkles, Utensils, Waves } from "lucide-react";
import Link from "next/link";

import { ArticleCard } from "@/components/article/article-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CategoryCard } from "@/components/category/category-card";
import { Container } from "@/components/shared/container";
import { getCategories } from "@/services/category.service";
import { getFeaturedArticles } from "@/services/article.service";
import { getDiseases } from "@/services/disease.service";
import { getSymptoms } from "@/services/symptom.service";
import { getAuthors } from "@/services/author.service";

export default async function Home() {
  const [categories, featuredArticles, diseases, symptoms, authors] = await Promise.all([
    getCategories(),
    getFeaturedArticles(6),
    getDiseases(),
    getSymptoms(),
    getAuthors(),
  ]);
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));
  const authorNames = new Map(authors.map((author) => [author.id, author.name]));
  const tools = [
    { name: "BMI Calculator", description: "Hitung indeks massa tubuh", icon: HeartPulse },
    { name: "Calorie Calculator", description: "Perkirakan kebutuhan kalori", icon: Utensils },
    { name: "Water Intake", description: "Perkirakan kebutuhan air", icon: Waves },
    { name: "Sleep Calculator", description: "Temukan waktu tidur", icon: Moon },
  ];

  return (
    <div className="min-h-screen bg-[#f6f8f5] text-[#173b35]">
      <div>
        <section className="border-b border-border bg-[#f6f8f5]">
          <Container className="grid gap-12 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
          <div>
            <Badge variant="secondary" className="mb-6 gap-1 bg-[#dcefe8] text-[#236b5a]"><Sparkles className="size-3" /> Informasi kesehatan yang lebih jelas</Badge>
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Pahami kesehatanmu. Ambil keputusan yang lebih baik.</h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#54706a]">Temukan informasi kesehatan yang mudah dipahami, terstruktur, dan didukung sumber terpercaya.</p>
            <div className="mt-8 flex max-w-xl flex-wrap gap-3">
              <Button asChild size="lg"><a href="/search">Cari Informasi <Search /></a></Button>
              <Button asChild size="lg" variant="outline"><a href="#topics">Jelajahi Topik <ArrowRight /></a></Button>
            </div>
            <form action="/search" className="mt-5 flex max-w-xl gap-2 rounded-lg border border-[#cfe0d9] bg-white p-2 shadow-sm">
              <Search className="ml-3 mt-2.5 size-4 shrink-0 text-[#6d8981]" />
              <Input name="q" aria-label="Cari informasi kesehatan" placeholder="Cari penyakit, gejala, makanan, atau tips kesehatan..." className="border-0 shadow-none focus-visible:ring-0" />
              <Button type="submit" size="lg">Cari</Button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-[#6d8981]"><span>Populer:</span>{["Diabetes", "Demam", "Batuk", "Sakit kepala", "Asam lambung"].map((query) => <Button key={query} asChild variant="link" className="h-auto p-0 text-[#54706a]"><a href={`/search?q=${encodeURIComponent(query)}`}>{query}</a></Button>)}</div>
          </div>
          <Card className="border-[#cfe0d9] bg-[#e5f1ec] shadow-none">
            <CardHeader>
              <div className="mb-3 flex size-11 items-center justify-center rounded-lg bg-[#2c8b73] text-white"><ShieldCheck className="size-6" /></div>
              <CardTitle className="text-2xl">Informasi yang bisa dipercaya</CardTitle>
              <CardDescription className="text-[#54706a]">Konten dirancang untuk membantu kamu memahami, bukan mendiagnosis.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm text-[#365c53]"><p>✓ Bahasa yang mudah dipahami</p><p>✓ Tanggal pembaruan yang transparan</p><p>✓ Referensi dan medical review bila tersedia</p></CardContent>
          </Card>
          </Container>
        </section>

        <section id="topics" className="border-y border-[#dce8e2] bg-white">
          <Container className="py-16">
            <p className="text-sm font-medium text-[#2c8b73]">Mulai menjelajah</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Topik kesehatan pilihan</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
            </div>
          </Container>
        </section>

        <section id="articles" className="bg-[#f6f8f5]">
          <Container className="py-16">
          <p className="text-sm font-medium text-[#2c8b73]">Bacaan terbaru</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Artikel Pilihan</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{featuredArticles.map((article) => <ArticleCard key={article.id} article={article} authorName={authorNames.get(article.authorId)} categoryName={categoryNames.get(article.categoryId)} />)}</div>
          </Container>
        </section>

        <section className="border-y border-border bg-white"><Container className="py-16"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-medium text-[#2c8b73]">Kenali lebih jauh</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Penyakit yang Sering Dicari</h2></div><Button asChild variant="link"><Link href="/penyakit">Lihat semua <ArrowRight /></Link></Button></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{diseases.slice(0, 4).map((disease) => <Card key={disease.id} className="shadow-none"><CardHeader><CardTitle className="text-lg">{disease.name}</CardTitle><CardDescription>{disease.shortDescription}</CardDescription></CardHeader><CardContent><Button asChild variant="link" className="h-auto px-0"><Link href={`/penyakit/${disease.slug}`}>Pelajari <ArrowRight /></Link></Button></CardContent></Card>)}</div></Container></section>

        <section><Container className="py-16"><p className="text-sm font-medium text-[#2c8b73]">Cari tahu tentang tubuhmu</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Sedang mencari tahu tentang gejala?</h2><div className="mt-8 flex flex-wrap gap-3">{symptoms.slice(0, 6).map((symptom) => <Button key={symptom.id} asChild variant="outline"><Link href={`/gejala/${symptom.slug}`}>{symptom.name}</Link></Button>)}</div></Container></section>

        <section className="bg-[#e5f1ec]"><Container className="py-16"><p className="text-sm font-medium text-[#2c8b73]">Bantu langkah kecilmu</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Tools Kesehatan</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{tools.map(({ name, description, icon: Icon }) => <Card key={name} className="border-[#cfe0d9] bg-white shadow-none"><CardHeader><Icon className="size-6 text-[#2c8b73]" /><CardTitle className="mt-2 text-base">{name}</CardTitle><CardDescription>{description}</CardDescription></CardHeader><CardContent><Button asChild variant="link" className="h-auto px-0"><a href="/tools">Buka tools <ArrowRight /></a></Button></CardContent></Card>)}</div></Container></section>

        <section><Container className="py-16"><div className="max-w-2xl"><p className="text-sm font-medium text-[#2c8b73]">Mengapa HealthPlatform</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Informasi kesehatan yang transparan.</h2></div><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{[{ title: "Medical Review", text: "Konten tertentu ditinjau oleh profesional kesehatan." }, { title: "Updated Content", text: "Tanggal pembaruan ditampilkan dengan jelas." }, { title: "Trusted Sources", text: "Referensi dapat ditelusuri saat tersedia." }, { title: "Easy to Understand", text: "Bahasa dibuat agar mudah dipahami." }].map((item) => <div key={item.title} className="border-l-2 border-[#9bcbbb] pl-4"><h3 className="font-medium">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p></div>)}</div></Container></section>

        <section className="bg-[#173b35] text-white"><Container className="flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between"><div><p className="text-3xl font-semibold tracking-tight">Mulai perjalanan kesehatanmu.</p><p className="mt-2 text-[#c0d8d0]">Jelajahi informasi yang membantu kamu mengambil keputusan lebih baik.</p></div><Button asChild size="lg" variant="secondary"><a href="#topics">Jelajahi Informasi <ArrowRight /></a></Button></Container></section>
      </div>

    </div>
  );
}
