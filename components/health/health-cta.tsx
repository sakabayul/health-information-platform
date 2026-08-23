import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HealthCta() {
  return (
    <section className="bg-[#173b35] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Ingin mengetahui lebih banyak tentang kesehatan?
          </h2>
          <p className="mt-2 text-[#c0d8d0]">
            Temukan bacaan yang relevan untuk langkah sehat berikutnya.
          </p>
        </div>
        <Button asChild size="lg" variant="secondary">
          <Link href="/artikel">Jelajahi Semua Artikel</Link>
        </Button>
      </div>
    </section>
  );
}
