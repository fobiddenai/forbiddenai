import type { Metadata } from "next";
import { ContactLink, PageFrame, PageIntro } from "@/components/PageIntro";
import { practices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Software, consulting, and AI from Forbidden AI: what we take on, and what we will not.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageFrame>
      <PageIntro
        title="What we take on, and what we won’t"
        lede="Three practices, one studio. We write the boundary down so the work does not quietly become something else."
      />
      {practices.map((practice) => (
        <section key={practice.slug} data-gap className="grid gap-10 border-t border-line pt-10 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(2.6rem,6vw,6rem)]">{practice.title}</h2>
            <p className="mt-6 max-w-[40ch] text-xl leading-relaxed text-soft">{practice.summary}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            {[{ title: "We take on", items: practice.takeOn, tone: "" }, { title: "We leave", items: practice.leave, tone: "text-soft" }].map((list) => (
              <div key={list.title}>
                <h3 className="font-display text-2xl font-bold tracking-tight">{list.title}</h3>
                <ul className={`mt-5 space-y-4 text-lg leading-relaxed ${list.tone}`}>
                  {list.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="mt-20"><ContactLink /></div>
    </PageFrame>
  );
}
