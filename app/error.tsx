"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="flex min-h-[55vh] flex-col items-center justify-center px-6 text-center"><p className="text-sm font-medium text-destructive">Terjadi kesalahan</p><h1 className="mt-3 text-3xl font-semibold">Halaman tidak dapat dimuat.</h1><p className="mt-4 max-w-md text-muted-foreground">Coba muat ulang halaman atau kembali ke beranda.</p><div className="mt-8 flex gap-3"><Button onClick={() => reset()}>Coba lagi</Button><Button asChild variant="outline"><Link href="/">Beranda</Link></Button></div></main>;
}
