import Image from "next/image";
import { ArrowRight, Search, ShieldCheck, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import SearchForm from "../forms/search-form";


export default async function HomeHero() {
  return (
    <section className="relative min-h-[93vh] overflow-hidden border-b border-border bg-[#f6f8f5]">
      {/* Gambar Latar Belakang Seluruh Section Hero */}
      <Image
        src="/home/Hero.png"
        alt="Hero Background"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay tipis agar teks & kartu tetap kontras dan mudah dibaca */}
      <div className="absolute inset-0 bg-[#f6f8f5]/30" />

      {/* Konten Hero (di atas gambar latar belakang) */}
      <Container className="relative z-10 grid gap-12 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
        <div>
          <Badge
            variant="secondary"
            className="mb-6 gap-1 bg-[#dcefe8] text-[#236b5a]"
          >
            <Sparkles className="size-3" /> Informasi kesehatan yang lebih jelas
          </Badge>
          <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Pahami kesehatanmu. Ambil keputusan yang lebih baik.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-[#54706a]">
            Temukan informasi kesehatan yang mudah dipahami, terstruktur, dan
            didukung sumber terpercaya.
          </p>
          <div className="mt-8 flex max-w-xl flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="/search">
                Cari Informasi <Search />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#topics">
                Jelajahi Topik <ArrowRight />
              </a>
            </Button>
          </div>

          <SearchForm ariaLabel={"Cari informasi kesehatan"} placeholder={"Cari penyakit, gejala, makanan, atau tips kesehatan..."} />

          <div className="mt-4 flex flex-wrap gap-2 text-sm text-primary">
            <span>Populer:</span>
            {["Diabetes", "Demam", "Batuk", "Sakit kepala", "Asam lambung"].map(
              (query) => (
                <Button
                  key={query}
                  asChild
                  variant="link"
                  className="h-auto p-0 text-[#54706a]"
                >
                  <a href={`/search?q=${encodeURIComponent(query)}`}>{query}</a>
                </Button>
              ),
            )}
          </div>
        </div>

        <Card className="border-[#cfe0d9] bg-[#e5f1ec]/90 shadow-sm backdrop-blur-sm">
          <CardHeader>
            <div className="mb-3 flex size-11 items-center justify-center rounded-lg bg-[#2c8b73] text-white">
              <ShieldCheck className="size-6" />
            </div>
            <CardTitle className="text-2xl">
              Informasi yang bisa dipercaya
            </CardTitle>
            <CardDescription className="text-[#54706a]">
              Konten dirancang untuk membantu kamu memahami, bukan mendiagnosis.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm text-[#365c53]">
            <p>✓ Bahasa yang mudah dipahami</p>
            <p>✓ Tanggal pembaruan yang transparan</p>
            <p>✓ Referensi dan medical review bila tersedia</p>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}