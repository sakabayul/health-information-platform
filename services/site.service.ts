import { siteConfig } from "@/data/site";
import type { SiteConfig } from "@/models/common";

export async function getSiteConfig(): Promise<SiteConfig> {
  return siteConfig;
}
