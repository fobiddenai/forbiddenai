import type { MetadataRoute } from "next";
import { site, tools } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Don't index JS/CSS chunk files — only meaningful pages
        disallow: ["/tools/erd-forge/app/assets/"],
      },
    ],
    // The same file answers on every subdomain, so it names every sitemap.
    sitemap: [site.url, ...tools.map((tool) => tool.href)].map((url) => `${url}/sitemap.xml`),
  };
}
