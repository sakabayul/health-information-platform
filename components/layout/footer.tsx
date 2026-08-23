import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/data/site";

const exploreLinks = [
  ["Kesehatan", "/kesehatan"],
  ["Penyakit", "/penyakit"],
  ["Gejala", "/gejala"],
  ["Artikel", "/artikel"],
];

const resourceLinks = [
  ["Health Tools", "/tools"],
  ["FAQ", "/faq"],
  ["About", "/about"],
];

const companyLinks = [
  ["Tentang Kami", "/about"],
  ["Kontak", "/contact"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
];

function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return <div><h2 className="text-sm font-medium text-foreground">{title}</h2><ul className="mt-4 space-y-3 text-sm text-muted-foreground">{links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-foreground">{label}</Link></li>)}</ul></div>;
}

export function Footer() {
  return <footer className="border-t border-border bg-muted/30"><div className="mx-auto max-w-6xl px-6 py-12"><div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]"><div><Link href="/" className="text-lg font-semibold">Health<span className="text-primary">Platform</span></Link><p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">{siteConfig.description}</p></div><FooterLinks title="Explore" links={exploreLinks} /><FooterLinks title="Resources" links={resourceLinks} /><FooterLinks title="Company" links={companyLinks} /></div><Separator className="my-8" /><div className="flex flex-col gap-3 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between"><p>Informasi ini untuk edukasi dan bukan pengganti konsultasi medis.</p><p>© 2026 {siteConfig.name}. All rights reserved.</p></div></div></footer>;
}
