"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import type { ComponentProps } from "react";
import { site, tools } from "@/lib/site";

/**
 * Which page is showing, read from the page tree and not the address: on a subdomain the two differ,
 * and the address would not match the HTML made at build time.
 */
export function useSection() {
  const [first, second] = useSelectedLayoutSegments();
  const tool = first === "tools" ? tools.find((item) => item.slug === second) : undefined;
  // Tool pages and the 404 page are shown on subdomains, where "/about" is not ours to answer.
  const base = tool || first === "/_not-found" ? site.url : "";
  return { first, tool, base };
}

/** A link to a studio page ("/about") that also works from a tool's subdomain. Full addresses pass through. */
export function SiteLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { base } = useSection();
  return <Link href={href.startsWith("/") ? `${base}${href}` : href} {...props} />;
}
