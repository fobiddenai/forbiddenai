import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame, PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy and data principles of Forbidden AI. Local-first tools, zero data tracking, and transparent engineering.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageFrame>
      <PageIntro
        title="Privacy by design. No telemetry theatre."
        lede="We build software with a simple assumption: your data belongs to you, not our servers. When we build developer tools, privacy is architectural, not a legal disclaimer."
      />


      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2">
        <div className="max-w-xl space-y-6 text-lg leading-relaxed text-soft">
          <h2 className="pt-6 font-display text-3xl font-bold tracking-tight text-ice">
            Local-First Tools & Zero Server Storage
          </h2>
          <p>
            Developer tools published by Forbidden AI — including{" "}
            <Link
              href="https://erd-forge.forbiddenai.in"
              className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
            >
              ERD Forge
            </Link>{" "}
            — are architected as local-first browser applications. Your database schemas,
            table structures, SQL DDL imports, and diagram designs are executed entirely
            within your local browser via WebAssembly (wa-sqlite) and stored in your
            sandboxed Origin Private File System (OPFS).
          </p>
          <p>
            None of your schemas, entity diagrams, queries, or database credentials are
            ever uploaded, stored, logged, or processed on remote servers. If you close your
            browser or clear your local browser storage, your data stays strictly under your control.
          </p>

          <h2 className="pt-6 font-display text-3xl font-bold tracking-tight text-ice">
            Website Analytics & Performance
          </h2>
          <p>
            On our public informational website ({site.url.replace("https://", "")}), we
            run no analytics or tracking scripts, and our server keeps no record of who visits.
            Cloudflare, which delivers the site and protects it from attacks, handles each
            request on the way, including its IP address.
          </p>

          <h2 id="vanik" className="scroll-mt-28 pt-6 font-display text-3xl font-bold tracking-tight text-ice">
            Vanik Waiting List
          </h2>
          <p>
            If you ask us to tell you when Vanik is ready, we keep your mobile number, your
            city, the page you asked from and the time. We use them only to tell you about
            Vanik, and we don’t sell them or give them to advertisers. They are kept on our
            server in India, and a copy reaches our own mailbox by email through Cloudflare and Google.
            Write to {site.email} at any time and we will delete them.
          </p>

          <h2 className="pt-6 font-display text-3xl font-bold tracking-tight text-ice">
            Communications & Inquiries
          </h2>
          <p>
            When you contact Forbidden AI regarding consulting, software development, or tool
            feedback, any information you provide (such as your name and email address) is used
            exclusively to communicate directly with you regarding your inquiry. We do not sell,
            rent, or share your contact details with data brokers, advertisers, or third-party marketing networks.
          </p>
        </div>

        <dl className="space-y-8 border-l border-line pl-8">
          <div>
            <dt className="font-display text-xl font-bold">
              Tool Storage Architecture
            </dt>
            <dd className="mt-2 text-soft">
              In-Browser OPFS (SQLite WebAssembly) — 100% Client-Side
            </dd>
          </div>
          <div>
            <dt className="font-display text-xl font-bold">
              Account Requirements
            </dt>
            <dd className="mt-2 text-soft">
              No account, registration, or credentials required
            </dd>
          </div>
          <div>
            <dt className="font-display text-xl font-bold">
              Third-Party Advertising
            </dt>
            <dd className="mt-2 text-soft">
              None — zero ad tracking or data brokers
            </dd>
          </div>
          <div>
            <dt className="font-display text-xl font-bold">
              Inquiries & Contact
            </dt>
            <dd className="mt-2 text-soft">
              <Link
                href="/contact"
                className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
              >
                forbiddenai.in/contact
              </Link>
            </dd>
          </div>
          <div>
            <dt className="font-display text-xl font-bold">
              Last Updated
            </dt>
            <dd className="mt-2 text-soft">October 2026</dd>
          </div>
        </dl>
      </div>


    </PageFrame>
  );
}

