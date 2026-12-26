import type { Metadata } from "next";
import { ContactLink, PageFrame, PageIntro } from "@/components/PageIntro";
import { approachSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Approach",
  description: "How Forbidden AI works: scope, build, ship. Written proposal first. You own the repo.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return (
    <PageFrame>
      <PageIntro
        title="A short sequence. No theatre."
        lede="Most projects fail in the gaps between vendors, decks, and “we’ll know it when we see it.” We keep the sequence short so those gaps do not appear."
      />
      <ol className="mt-20 md:mt-32">
        {approachSteps.map((step) => (
          <li key={step.title} className="grid gap-6 border-t border-line py-12 md:grid-cols-2 md:py-20">
            <h2 className="display text-[clamp(3rem,8vw,8rem)]">{step.title}</h2>
            <p className="max-w-[44ch] text-xl leading-relaxed text-soft md:self-end">{step.body}</p>
          </li>
        ))}
      </ol>
      <section className="rounded-3xl bg-[#1b1650] p-8 md:p-14">
        <h2 className="display text-[clamp(2.2rem,4.6vw,4.5rem)]">What you keep</h2>
        <p className="mt-6 max-w-[52ch] text-xl leading-relaxed text-[#cdd0f0]">
          The code, the repository, the credentials, and a written record of what was decided. If we stay on after
          launch, it is because you asked, not because the system is a black box.
        </p>
        <div className="mt-10"><ContactLink /></div>
      </section>
    </PageFrame>
  );
}
