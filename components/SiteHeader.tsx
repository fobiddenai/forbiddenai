"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mark } from "@/components/Mark";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = nav.map((item) => {
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={`py-3 transition-colors hover:text-white md:py-2 ${active ? "text-white" : "text-soft"}`}
      >
        {item.label}
      </Link>
    );
  });

  return (
    <header className="site-bar sticky top-0 z-40 h-[var(--bar)]">
      <div className="frame flex h-full items-center justify-between">
        <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark className="h-6 w-auto" />
          <span className="font-display text-lg font-bold tracking-tight">Forbidden <span className="text-violet">AI</span></span>
        </Link>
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
