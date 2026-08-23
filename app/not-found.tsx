import Link from "next/link";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <Container className="flex min-h-[55vh] flex-col items-center justify-center text-center"><p className="text-sm font-medium text-primary">404</p><h1 className="mt-3 text-4xl font-semibold tracking-tight">Informasi tidak ditemukan.</h1><p className="mt-4 max-w-md text-muted-foreground">Halaman atau informasi yang kamu cari mungkin sudah dipindahkan.</p><Button asChild className="mt-8"><Link href="/">Kembali ke Beranda</Link></Button></Container>;
}
