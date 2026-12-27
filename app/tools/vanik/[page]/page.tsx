import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageFrame, PageIntro } from "@/components/PageIntro";
import { VanikAsk } from "@/components/VanikAsk";
import { faqData, Faqs, JobLinks, JsonLd, Points } from "@/components/VanikParts";
import { site } from "@/lib/site";
import { tallyNotice, vanikHome, vanikPages } from "@/lib/vanik";

export const dynamicParams = false;

export const generateStaticParams = () => vanikPages.map(({ slug }) => ({ page: slug }));

type Props = { params: Promise<{ page: string }> };

const find = async ({ params }: Props) => {
  const { page: slug } = await params;
  return vanikPages.find((page) => page.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description, lang } = await find(props);
  const url = `${vanikHome}/${slug}`;
  return {
    title: { absolute: `${title} | Vanik` },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: lang ? "hi_IN" : "en_IN", siteName: site.name, url, images: "/opengraph-image.png" },
  };
}

export default async function VanikJobPage(props: Props) {
  const page = await find(props);
  const hindi = page.lang !== undefined;
  return (
    <PageFrame>
      <JsonLd
        data={[
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Vanik", item: vanikHome },
              { "@type": "ListItem", position: 2, name: page.label, item: `${vanikHome}/${page.slug}` },
            ],
          },
          faqData(page.faqs),
        ]}
      />
      <div lang={page.lang}>
        <nav aria-label="Breadcrumb" className="mb-8 text-soft">
          <a href={vanikHome} className="hover:text-white">Vanik</a> <span aria-hidden="true">/</span> <span aria-current="page">{page.label}</span>
        </nav>
        <PageIntro title={page.heading} lede={page.lede} />
        <VanikAsk hindi={hindi} />

        <section data-gap aria-labelledby="how" className="grid items-center gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <h2 id="how" className="display text-[clamp(2.4rem,5vw,5rem)]">{hindi ? "Kaise chalta hai" : "How it works"}</h2>
            <ol className="mt-10 list-decimal space-y-7 pl-7 marker:font-bold marker:text-violet">
              {page.steps.map((step) => (
                <li key={step.title} className="pl-3">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-1 max-w-[50ch] text-lg leading-relaxed text-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <Image unoptimized src={page.image.src} width={720} height={1565} alt={page.image.alt} className="mx-auto h-auto w-[min(72vw,21rem)] rounded-[2.25rem] border border-white/20" />
        </section>

        <section data-gap aria-label={hindi ? "Aur kya milta hai" : "Good to know"}>
          <Points items={page.points} />
        </section>
        <Faqs title={hindi ? "Sawaal" : "Questions"} items={page.faqs} />
        <JobLinks title={hindi ? "Vanik mein aur bhi" : "More in Vanik"} slugs={page.related} />
      </div>
      <p className="mt-20 max-w-[70ch] text-soft">Screens show made-up shops and customers. {tallyNotice}</p>
    </PageFrame>
  );
}
