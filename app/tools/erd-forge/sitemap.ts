import type { MetadataRoute } from "next";
import { toolSitemap } from "@/lib/site";

/** Served as /sitemap.xml on the tool's own subdomain. */
export default function sitemap(): MetadataRoute.Sitemap {
  return toolSitemap("erd-forge");
}
