import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function PageHeader({ className, ...props }: ComponentProps<"header">) {
  return <header className={cn("border-b border-border py-10", className)} {...props} />;
}
