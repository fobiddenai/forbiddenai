import type { MetadataRoute } from "next";
import { pagesUpdated, site } from "@/lib/site";

/** Studio pages only. Each tool lists its own pages in a sitemap on its own subdomain. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/tools", "/services", "/approach", "/about", "/contact", "/privacy"];
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: pagesUpdated }));
}
