import Image from "next/image";
import SearchForm from "../forms/search-form";


export function HealthHero() {
  return (
    <section className="relative min-h-[50vh] overflow-hidden border-b border-border bg-[#f6f8f5]">
      {/* Gambar Latar Belakang Seluruh Section Hero */}
      <Image
        src="/home/health-hero.png"
        alt="Hero Background"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay tipis agar teks & kartu tetap kontras dan mudah dibaca */}
      <div className="absolute inset-0 bg-[#f6f8f5]/30" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="text-sm font-medium text-primary">Health Platform</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
          Informasi Kesehatan
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          Temukan informasi kesehatan yang mudah dipahami tentang penyakit,
          nutrisi, kesehatan mental, dan gaya hidup.
        </p>

        <SearchForm ariaLabel={"Cari artikel kesehatan"} placeholder={"Cari artikel kesehatan..."} />
      </div>
    </section>
  );
}
