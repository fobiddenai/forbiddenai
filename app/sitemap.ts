import type { MetadataRoute } from "next";
import { site, tools } from "@/lib/site";

/** Change this when page content changes; a date that moves on every build teaches crawlers to ignore it. */
const UPDATED = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/tools", ...tools.map((tool) => tool.href), "/tools/erd-forge/sql-lineage", "/services", "/approach", "/about", "/contact", "/privacy"];
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: UPDATED }));
}
