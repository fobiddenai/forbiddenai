import type { Metadata } from "next";
import Image from "next/image";
import { PageFrame, PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

const home = "https://vanik.forbiddenai.in";

const description =
  "GST billing app for small shops in India. Make bills, track udhaar, stock and daily cash on your phone, even without internet. In English, Hindi, Marathi and Gujarati.";

export const metadata: Metadata = {
  title: "Vanik: GST billing app for small shops",
  description,
  alternates: { canonical: home },
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: home, images: "/opengraph-image.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Vanik",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, iOS",
  description,
  url: home,
  inLanguage: ["en", "hi", "mr", "gu"],
  author: { "@id": `${site.url}/#organization`, "@type": "Organization", name: site.name, url: site.url },
};

const parts = [
  {
    title: "Make the bill",
    body: "Pick the items and the customer. Vanik works out CGST, SGST or IGST and gives you a bill to print or share. You can also make a bill without GST.",
    image: "/shots/vanik-bill.webp",
    alt: "A finished GST bill in Vanik with items, tax and total",
  },
  {
    title: "Know who owes you",
    body: "Every bill on udhaar adds to the customer’s account, and every payment brings it down. Send a reminder on WhatsApp when it’s due.",
    image: "/shots/vanik-dues.webp",
    alt: "List of customers who owe money, in Gujarati",
  },
  {
    title: "Run it in your language",
    body: "English, Hindi, Marathi or Gujarati. Sales, purchases, stock, expenses, cash and reports are all on the first screen.",
    image: "/shots/vanik-home.webp",
    alt: "Vanik home screen in Marathi",
  },
];

const more = [
  { title: "No internet needed", body: "Your books are kept on your phone. Billing carries on when the network doesn’t." },
  { title: "Bring your Tally lists", body: "Export items, customers and dues from Tally to Excel, and Vanik reads them in." },
  { title: "More than one business", body: "Each has its own books, bill numbers and stock on the same phone." },
  { title: "Back up to a file", body: "Save everything to one file and open it on a new phone." },
];

export default function VanikPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageFrame>
        <PageIntro title="Vanik. Your shop’s books, on your phone." lede="GST bills, udhaar, stock and daily cash for small shops in India." />
        <p className="mt-10 inline-block rounded-2xl bg-[#1b1650] px-6 py-4 text-lg">
          Coming soon. There’s nothing to download yet; the app will be offered here when it’s ready.
        </p>

        {parts.map((part, index) => (
          <section key={part.title} data-gap className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
            <div className={index % 2 ? "md:order-2" : ""}>
              <h2 className="display text-[clamp(2.4rem,5vw,5rem)]">{part.title}</h2>
              <p className="mt-6 max-w-[42ch] text-xl leading-relaxed text-soft">{part.body}</p>
            </div>
            <Image unoptimized src={part.image} width={720} height={1565} alt={part.alt} className="mx-auto h-auto w-[min(72vw,21rem)] rounded-[2.25rem] border border-white/20" />
          </section>
        ))}

        <section data-gap aria-label="Also in Vanik">
          <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {more.map((item) => (
              <div key={item.title} className="border-t border-line pt-6">
                <dt className="font-display text-3xl font-bold tracking-tight">{item.title}</dt>
                <dd className="mt-3 max-w-[46ch] text-lg leading-relaxed text-soft">{item.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-14 text-soft">Screens show made-up shops and customers.</p>
        </section>
      </PageFrame>
    </>
  );
}
