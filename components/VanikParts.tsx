import { vanikHome, vanikPages, type VanikPage } from "@/lib/vanik";

const link = "underline decoration-violet decoration-2 underline-offset-4 hover:text-white";

export function ComingSoon({ hindi = false }: { hindi?: boolean }) {
  return (
    <p className="mt-10 inline-block rounded-2xl bg-[#1b1650] px-6 py-4 text-lg">
      {hindi ? "Jald aa raha hai. Abhi download nahi hai; taiyar hone par yahin milega." : "Coming soon. There’s nothing to download yet; the app will be offered here when it’s ready."}
    </p>
  );
}

export function Points({ items }: { items: VanikPage["points"] }) {
  return (
    <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="border-t border-line pt-6">
          <dt className="font-display text-3xl font-bold tracking-tight">{item.title}</dt>
          <dd className="mt-3 max-w-[46ch] text-lg leading-relaxed text-soft">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Faqs({ title, items }: { title: string; items: VanikPage["faqs"] }) {
  return (
    <section data-gap aria-labelledby="questions" className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
      <h2 id="questions" className="display text-[clamp(2.4rem,5vw,5rem)]">{title}</h2>
      <div>
        {items.map((item) => (
          <details key={item.question} className="border-t border-line py-5">
            <summary className="cursor-pointer text-xl font-bold">{item.question}</summary>
            <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function JobLinks({ title, slugs }: { title: string; slugs?: string[] }) {
  const pages = vanikPages.filter((page) => !slugs || slugs.includes(page.slug));
  return (
    <section data-gap aria-labelledby="jobs">
      <h2 id="jobs" className="display text-[clamp(2.4rem,5vw,5rem)]">{title}</h2>
      <ul className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
        {pages.map((page) => (
          <li key={page.slug} lang={page.lang}>
            <a href={`${vanikHome}/${page.slug}`} className={`font-display text-2xl font-bold ${link}`}>{page.label}</a>
            <p className="mt-2 max-w-[46ch] text-soft">{page.lede}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function JsonLd({ data }: { data: object[] }) {
  const text = JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replaceAll("<", "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: text }} />;
}

export const faqData = (items: VanikPage["faqs"]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
});
