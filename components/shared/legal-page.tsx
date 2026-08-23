import type { ReactNode } from "react";

import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";

export function LegalPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <><PageHeader><Container><h1 className="text-4xl font-semibold tracking-tight">{title}</h1><p className="mt-4 max-w-2xl text-muted-foreground">{description}</p></Container></PageHeader><Container className="max-w-4xl py-12"><div className="space-y-8 leading-7 text-muted-foreground">{children}</div></Container></>;
}
