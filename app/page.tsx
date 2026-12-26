import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/Mark";
import { OpeningScene } from "@/components/OpeningScene";
import { ContactLink } from "@/components/PageIntro";
import { ToolShowcase } from "@/components/ToolShowcase";
import { approachSteps, practices, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Software and AI studio in India` },
  alternates: { canonical: "/" },
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/brand/logo.png`,
        width: 512,
        height: 512,
      },
      description: site.description,
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
      email: site.email,
      sameAs: [
        "https://github.com/fobiddenai",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }} />
      <OpeningScene />

      <section aria-labelledby="tools-title" className="frame py-20 md:py-32">
        <h2 id="tools-title" className="display mb-10 text-[clamp(2.6rem,6vw,6rem)] md:mb-16">What we’ve made</h2>
        <ToolShowcase />
      </section>

      <section aria-labelledby="work-title" className="frame py-20 md:py-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <h2 id="work-title" className="display max-w-[12ch] text-[clamp(2.6rem,6vw,6rem)]">What we take on</h2>
          <Link href="/services" className="link text-lg">And what we won’t</Link>
        </div>
        <dl className="border-t border-line">
          {practices.map((practice) => (
            <div key={practice.slug} className="grid gap-3 border-b border-line py-8 md:grid-cols-2 md:items-baseline md:py-12">
              <dt className="font-display text-4xl font-bold tracking-tight md:text-6xl">{practice.title}</dt>
              <dd className="max-w-[48ch] text-lg leading-relaxed text-soft md:text-xl">{practice.summary}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="approach-title" className="bg-[#1b1650] py-20 md:py-32">
        <div className="frame">
          <h2 id="approach-title" className="display text-[clamp(2.6rem,6vw,6rem)]">Scope it, build it, hand it over</h2>
          <ol className="mt-12 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-14">
            {approachSteps.map((step) => (
              <li key={step.title}>
                <h3 className="font-display text-3xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-[#cdd0f0]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="end-title" className="relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(60%_90%_at_50%_100%,rgba(96,70,255,0.42),transparent)]" aria-hidden />
        <div className="frame relative flex flex-col items-center gap-10 py-28 text-center md:py-44">
          <Mark className="h-auto w-[min(70vw,24rem)]" />
          <h2 id="end-title" className="display max-w-[14ch] text-[clamp(2.8rem,7.4vw,7.5rem)]">Been told it can’t be done?</h2>
          <ContactLink />
        </div>
      </section>
    </>
  );
}
