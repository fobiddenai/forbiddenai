import { Mark } from "@/components/Mark";
import { SiteLink } from "@/components/SiteLink";
import { nav, site, tools } from "@/lib/site";

export function SiteFooter() {
  const pages = [...nav, { href: "/privacy", label: "Privacy" }];
  return (
    <footer className="border-t border-line">
      <div className="frame grid gap-12 py-14 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-24">
        <div>
          <Mark className="h-14 w-auto" title={site.name} />
          <a href={`mailto:${site.email}`} className="mt-6 inline-block py-1 text-soft hover:text-white">{site.email}</a>
          <p className="mt-1 text-soft">{site.location}</p>
          <p className="mt-1 text-soft">© {new Date().getFullYear()} {site.name}</p>
        </div>
        <nav aria-label="Tools" className="flex flex-col gap-1">
          {tools.map((tool) => <SiteLink key={tool.slug} href={tool.href} className="py-1.5 text-soft hover:text-white">{tool.name}</SiteLink>)}
        </nav>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-1">
          {pages.map((item) => <SiteLink key={item.href} href={item.href} className="py-1.5 text-soft hover:text-white">{item.label}</SiteLink>)}
        </nav>
      </div>
    </footer>
  );
}
