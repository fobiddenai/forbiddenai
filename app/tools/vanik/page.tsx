import type { Metadata } from "next";
import Image from "next/image";
import { PageFrame, PageIntro } from "@/components/PageIntro";
import { VanikAsk } from "@/components/VanikAsk";
import { faqData, Faqs, JobLinks, JsonLd, Points } from "@/components/VanikParts";
import { site } from "@/lib/site";
import { tallyNotice, vanikFaqs, vanikHome, vanikPromise } from "@/lib/vanik";

const description =
  "Keep Tally and carry your business on your phone. GST bills, udhar khata, stock and daily cash, even without internet, with the entries sent on to TallyPrime.";

export const metadata: Metadata = {
  title: { absolute: "Vanik: GST billing app that works with your Tally" },
  description,
  alternates: { canonical: vanikHome },
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: vanikHome, images: "/opengraph-image.png" },
};

const app = {
  "@type": "SoftwareApplication",
  name: "Vanik",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, iOS",
  description,
  url: vanikHome,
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
  { title: "More than one business", body: "Each has its own books, bill numbers and stock on the same phone." },
  { title: "Back up to a file", body: "Save everything to one file, lock it with a code, and open it on a new phone." },
  { title: "Your CA gets what they need", body: "GST on sales and purchases in an Excel file, and the entries in Tally if you use it." },
];

export default function VanikPage() {
  return (
    <>
      <JsonLd data={[app, faqData(vanikFaqs)]} />
      <PageFrame>
        <PageIntro title={vanikPromise} lede="Vanik is a GST billing app for shops and traders in India. You bill, collect and check stock on your phone. Your accountant stays in Tally, and the entries get there by themselves." />
        <VanikAsk />

        <section data-gap aria-labelledby="tally" className="rounded-[2rem] bg-panel px-6 py-12 md:px-14 md:py-20">
          <h2 id="tally" className="display text-[clamp(2.4rem,5vw,5rem)]">Nobody has to leave Tally.</h2>
          <div className="mt-8 grid gap-8 text-lg leading-relaxed text-soft md:grid-cols-2 md:gap-16">
            <p>Tally sits on the office computer, and you don’t. Vanik brings your items, customers and old bills to your phone, and carries on from your last bill number.</p>
            <p>New sales, purchases and payments go to TallyPrime when your phone and the computer are on the same Wi-Fi. Your accountant works as before. <a href={`${vanikHome}/tally-on-mobile`} className="text-ice underline decoration-violet decoration-2 underline-offset-4 hover:text-white">See how it works with Tally</a>.</p>
          </div>
        </section>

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
          <Points items={more} />
        </section>
        <JobLinks title="What do you need done?" />
        <Faqs title="Questions" items={vanikFaqs} />
        <p className="mt-20 max-w-[70ch] text-soft">Screens show made-up shops and customers. {tallyNotice}</p>
      </PageFrame>
    </>
  );
}
