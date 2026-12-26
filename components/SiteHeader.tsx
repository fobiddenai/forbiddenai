"use client";

import { useState } from "react";
import { Mark } from "@/components/Mark";
import { SiteLink, useSection } from "@/components/SiteLink";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const { first, tool } = useSection();
  const [open, setOpen] = useState(false);
  const items = tool
    ? [...tool.nav, { href: "/tools", label: "More tools" }, { href: "/contact", label: "Contact" }, { href: "/", label: site.name }]
    : nav;
  const links = items.map((item) => {
    const active = !tool && item.href === `/${first}`;
    return (
      <SiteLink
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={`py-3 transition-colors hover:text-white md:py-2 ${active ? "text-white" : "text-soft"}`}
      >
        {item.label}
      </SiteLink>
    );
  });

  return (
    <header className="site-bar sticky top-0 z-40 h-[var(--bar)]">
      <div className="frame flex h-full items-center justify-between">
        <SiteLink href={tool?.href ?? "/"} aria-label={`${tool?.name ?? site.name} home`} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark className="h-6 w-auto" />
          <span className="font-display text-lg font-bold tracking-tight">{tool ? tool.name : <>Forbidden <span className="text-violet">AI</span></>}</span>
        </SiteLink>
        <nav aria-label="Primary" className="hidden gap-8 md:flex">{links}</nav>
        <button type="button" className="button min-h-11 px-5 py-2 md:hidden" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="phone-menu" aria-label="Primary" className="frame flex h-[calc(100svh-var(--bar))] flex-col bg-night pt-6 font-display text-4xl font-bold tracking-tight md:hidden">
          {links}
        </nav>
      ) : null}
    </header>
  );
}
