import type { Metadata } from "next";
import { PageFrame, PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Write to Forbidden AI about software, consulting, AI, or one of our tools: ${site.email}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageFrame>
      <PageIntro title="Write to us" lede="One address for everything: new work, and help with our tools." />
      <a href={`mailto:${site.email}`} className="link display mt-16 inline-block text-[clamp(1.55rem,5.6vw,5.5rem)] tracking-tight md:mt-24">
        {site.email}
      </a>
      <div data-gap className="grid gap-12 border-t border-line pt-10 md:grid-cols-2">
        <section>
          <h2 className="font-display text-3xl font-bold tracking-tight">New work</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-soft">
            Tell us what you need, what you have now, and when it has to work. Plain words are fine.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl font-bold tracking-tight">Help with a tool</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-soft">
            Say which tool, what you did, and what happened. A screenshot helps. Please don’t send passwords.
          </p>
        </section>
      </div>
    </PageFrame>
  );
}
