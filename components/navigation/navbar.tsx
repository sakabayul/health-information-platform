"use client";

import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navigation = [
  { label: "Kesehatan", href: "/kesehatan" },
  { label: "Penyakit", href: "/penyakit" },
  { label: "Gejala", href: "/gejala" },
  { label: "Nutrisi", href: "/kategori/nutrisi" },
  { label: "Mental", href: "/kategori/kesehatan-mental" },
  { label: "Tools", href: "/tools" },
];

export function Navbar() {
  const pathname = usePathname();

  return <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6"><Link href="/" className="shrink-0 text-lg font-semibold tracking-tight">Health<span className="text-primary">Platform</span></Link><nav className="hidden items-center gap-5 lg:flex" aria-label="Navigasi utama">{navigation.map((item) => <Link key={item.href} href={item.href} className={`text-sm transition-colors hover:text-foreground ${pathname === item.href ? "font-medium text-foreground" : "text-muted-foreground"}`}>{item.label}</Link>)}</nav><div className="flex items-center gap-2"><Button asChild variant="ghost" size="icon" aria-label="Cari"><Link href="/search"><Search /></Link></Button><Sheet><SheetTrigger asChild><Button variant="outline" size="icon" className="lg:hidden" aria-label="Buka menu"><Menu /></Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>HealthPlatform</SheetTitle><SheetDescription>Jelajahi informasi kesehatan.</SheetDescription></SheetHeader><nav className="flex flex-col gap-1 px-6" aria-label="Navigasi mobile">{navigation.map((item) => <SheetClose asChild key={item.href}><Link href={item.href} className={`rounded-md px-3 py-2 text-sm hover:bg-muted ${pathname === item.href ? "bg-muted font-medium" : "text-muted-foreground"}`}>{item.label}</Link></SheetClose>)}</nav></SheetContent></Sheet></div></div></header>;
}
