import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, HeartPulse, Moon, Utensils, Waves } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { getAuthors } from "@/services/author.service";
import { getDiseases } from "@/services/disease.service";
import { getSymptoms } from "@/services/symptom.service";
import { ArticleCard } from "@/components/article/article-card";
import { CategoryCard } from "@/components/category/category-card";
import { getCategories } from "@/services/category.service";
import { getFeaturedArticles } from "@/services/article.service";

import HomeHero from "@/components/home/home-hero";

export default async function Home() {
  const [categories, featuredArticles, diseases, symptoms, authors] =
    await Promise.all([
      getCategories(),
      getFeaturedArticles(6),
      getDiseases(),
      getSymptoms(),
      getAuthors(),
    ]);
  const categoryNames = new Map(
    categories.map((category) => [category.id, category.name]),
  );
  const authorNames = new Map(
    authors.map((author) => [author.id, author.name]),
  );
  const tools = [
    {
      name: "BMI Calculator",
      description: "Hitung indeks massa tubuh",
      icon: HeartPulse,
    },
    {
      name: "Calorie Calculator",
      description: "Perkirakan kebutuhan kalori",
      icon: Utensils,
    },
    {
      name: "Water Intake",
      description: "Perkirakan kebutuhan air",
      icon: Waves,
    },
    {
      name: "Sleep Calculator",
      description: "Temukan waktu tidur",
      icon: Moon,
    },
  ];

  return (
    <div className="bg-[#f6f8f5] text-[#173b35]">
      <HomeHero />

      <section id="topics" className="border-y border-[#dce8e2] bg-white">
        <Container className="py-16">
          <p className="text-sm font-medium text-[#2c8b73]">Mulai menjelajah</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Topik kesehatan pilihan
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </Container>
      </section>

      <section id="articles" className="bg-[#f6f8f5]">
        <Container className="py-16">
          <p className="text-sm font-medium text-[#2c8b73]">Bacaan terbaru</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Artikel Pilihan
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                authorName={authorNames.get(article.authorId)}
                categoryName={categoryNames.get(article.categoryId)}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-white">
        <Container className="py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#2c8b73]">
                Kenali lebih jauh
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Penyakit yang Sering Dicari
              </h2>
            </div>
            <Button asChild variant="link">
              <Link href="/penyakit">
                Lihat semua <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {diseases.slice(0, 4).map((disease) => (
              <Card key={disease.id} className="shadow-none">
                <CardHeader>
                  <CardTitle className="text-lg">{disease.name}</CardTitle>
                  <CardDescription>{disease.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="link" className="h-auto px-0">
                    <Link href={`/penyakit/${disease.slug}`}>
                      Pelajari <ArrowRight />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <p className="text-sm font-medium text-[#2c8b73]">
            Cari tahu tentang tubuhmu
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Sedang mencari tahu tentang gejala?
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {symptoms.slice(0, 6).map((symptom) => (
              <Button key={symptom.id} asChild variant="outline">
                <Link href={`/gejala/${symptom.slug}`}>{symptom.name}</Link>
              </Button>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#e5f1ec]">
        <Container className="py-16">
          <p className="text-sm font-medium text-[#2c8b73]">
            Bantu langkah kecilmu
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Tools Kesehatan
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map(({ name, description, icon: Icon }) => (
              <Card
                key={name}
                className="border-[#cfe0d9] bg-white shadow-none"
              >
                <CardHeader>
                  <Icon className="size-6 text-[#2c8b73]" />
                  <CardTitle className="mt-2 text-base">{name}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="link" className="h-auto px-0">
                    <a href="/tools">
                      Buka tools <ArrowRight />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2c8b73]">
              Mengapa HealthPlatform
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Informasi kesehatan yang transparan.
            </h2>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Medical Review",
                text: "Konten tertentu ditinjau oleh profesional kesehatan.",
              },
              {
                title: "Updated Content",
                text: "Tanggal pembaruan ditampilkan dengan jelas.",
              },
              {
                title: "Trusted Sources",
                text: "Referensi dapat ditelusuri saat tersedia.",
              },
              {
                title: "Easy to Understand",
                text: "Bahasa dibuat agar mudah dipahami.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-l-2 border-[#9bcbbb] pl-4"
              >
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#173b35] text-white">
        <Container className="flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-3xl font-semibold tracking-tight">
              Mulai perjalanan kesehatanmu.
            </p>
            <p className="mt-2 text-[#c0d8d0]">
              Jelajahi informasi yang membantu kamu mengambil keputusan lebih
              baik.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary">
            <a href="/kesehatan">
              Jelajahi Informasi <ArrowRight />
            </a>
          </Button>
        </Container>
      </section>
    </div>
  );
}
