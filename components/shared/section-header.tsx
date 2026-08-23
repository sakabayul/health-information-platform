import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function SectionHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("space-y-2", className)} {...props} />;
}
