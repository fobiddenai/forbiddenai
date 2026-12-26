import Image from "next/image";
import Link from "next/link";
import { tools } from "@/lib/site";

/** Real screens; sample shops and tables. Unoptimized: already sized, and the CDN can cache the plain files. */
function Screens({ slug }: { slug: (typeof tools)[number]["slug"] }) {
  if (slug === "erd-forge") {
    return (
      <div className="relative ml-[8%] overflow-hidden rounded-tl-2xl border-t border-l border-line lg:ml-0">
        <Image unoptimized src="/shots/erd-forge.webp" width={1470} height={786} alt="ERD Forge showing two linked tables, with the schema text beside them" className="h-auto w-[150%] max-w-none" />
      </div>
    );
  }
  return (
    <div className="flex items-start justify-center gap-[4%] px-[6%]">
      {[
        { src: "/shots/vanik-home.webp", alt: "Vanik home screen in Marathi", drop: "mt-[16%]" },
        { src: "/shots/vanik-bill.webp", alt: "A finished GST bill in Vanik", drop: "" },
        { src: "/shots/vanik-dues.webp", alt: "Who owes money, in Gujarati", drop: "mt-[24%]" },
      ].map((shot) => (
        <Image key={shot.src} unoptimized src={shot.src} width={720} height={1565} alt={shot.alt} className={`h-auto w-[31%] rounded-[1.1rem] border border-white/20 md:rounded-[1.75rem] ${shot.drop}`} />
      ))}
    </div>
  );
}

export function ToolShowcase({ level: Heading = "h3" }: { level?: "h2" | "h3" }) {
  return (
    <div className="grid gap-6">
      {tools.map((tool) => (
        <article key={tool.slug} className={`relative grid overflow-hidden rounded-3xl lg:h-[36rem] lg:grid-cols-2 ${tool.slug === "vanik" ? "bg-[#1b1650]" : "bg-panel"}`}>
          <div className="flex flex-col items-start gap-5 p-7 md:p-12">
            <p className="text-soft">{tool.status}</p>
            <Heading className="display text-[clamp(3rem,6vw,6rem)]">{tool.name}</Heading>
            <p className="font-display text-2xl font-semibold tracking-tight">{tool.line}</p>
            <p className="max-w-[42ch] text-lg leading-relaxed text-soft">{tool.description}</p>
            <Link href={tool.href} className="button mt-auto after:absolute after:inset-0">
              {tool.slug === "vanik" ? "Look inside Vanik" : "Open ERD Forge"}
            </Link>
          </div>
          <div className="h-80 pt-4 md:h-[30rem] lg:h-auto lg:pt-14"><Screens slug={tool.slug} /></div>
        </article>
      ))}
    </div>
  );
}
