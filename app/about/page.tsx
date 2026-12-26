import type { Metadata } from "next";
import Image from "next/image";
import { ContactLink, PageFrame, PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "Forbidden AI is a small studio in India working with clients worldwide. Early, independent, and allergic to hype.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageFrame>
      <PageIntro
        title="A small studio in India. Clients anywhere."
        lede="We are at the beginning. That is not a branding line; it is the true state of the company. We would rather say that than invent a pedigree."
      />
      <Image unoptimized preload src="/brand/banner.webp" width={1600} height={900} alt="The glowing 403 logo above the words Forbidden AI, built for what’s forbidden" className="mt-16 h-auto w-full rounded-3xl md:mt-24" />
      <div data-gap className="grid gap-10 text-xl leading-relaxed text-soft md:grid-cols-2 md:gap-20">
        <p className="max-w-[48ch]">
          Forbidden AI designs, builds, and advises on software and AI. 403 is what a server answers when a door is
          closed to you. We refuse the unsafe, the theatrical, and the work that only exists to look like work. The rest
          of those doors we like to open.
        </p>
        <p className="max-w-[48ch]">
          We are based in India and take on teams wherever they are. Time zones are a logistics problem, not a
          personality. When we have an office address, it will appear here. Until then, the studio is the work.
        </p>
      </div>
      <div className="mt-16"><ContactLink /></div>
    </PageFrame>
  );
}
