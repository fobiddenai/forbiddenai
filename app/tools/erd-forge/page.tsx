import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageFrame } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ERD Forge — Free Browser-Based Database Schema Designer",
  description:
    "Design, visualize, and document database schemas in your browser. Import SQL DDL from PostgreSQL, MySQL, and SQLite. Analyze query lineage. Local-first — no account, no server, your data never leaves your device. Free and open source.",
  openGraph: {
    title: "ERD Forge — Free Browser-Based Database Schema Designer",
    description:
      "Local-first ERD tool. Import SQL DDL, visualize relationships, analyze query lineage — all in the browser. No sign-up. Built by Forbidden AI.",
    url: `${site.url}/tools/erd-forge`,
    siteName: site.name,
    type: "website",
    images: "/opengraph-image.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "ERD Forge — Free ERD Tool in Your Browser",
    description:
      "No sign-up. No server. Your data stays on your device. Built by Forbidden AI.",
  },
  alternates: {
    canonical: `${site.url}/tools/erd-forge`,
  },
  keywords: [
    "ERD tool",
    "database schema designer",
    "ER diagram",
    "free ERD tool",
    "browser based ERD",
    "SQL DDL import",
    "local-first database tool",
    "no account database tool",
    "entity relationship diagram",
    "query lineage analyzer",
    "sql lineage visualizer",
    "column-level sql lineage",
    "wa-sqlite",
    "OPFS database designer",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ERD Forge",
  applicationCategory: "DeveloperApplication",
  applicationSubCategory: "Database Tool",
  operatingSystem: "Web Browser",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Local-first ERD modeling and SQL lineage analyzer. Design database schemas visually, import SQL DDL from PostgreSQL, MySQL, SQLite, and SQL Server, trace table and column-level query lineage across 9 dialects, and export diagrams — all in the browser. No account. No server. Your data never leaves your device.",
  featureList: [
    "Visual ERD canvas with drag-and-drop tables",
    "SQL DDL import — PostgreSQL, MySQL, SQLite, SQL Server",
    "Table and column-level SQL query lineage analyzer across 9 dialects",
    "Local-first OPFS storage — data never leaves the browser",
    "Export diagrams to PNG, SVG, and lineage mappings to CSV",
    "Progressive Web App — installable, works offline",
    "Dark and light theme",
    "Free and open source",
  ],
  author: {
    "@type": "Organization",
    name: "Forbidden AI",
    url: site.url,
  },
  url: `${site.url}/tools/erd-forge`,
  downloadUrl: `${site.url}/tools/erd-forge/app/`,
  softwareVersion: "0.1.0",
  isAccessibleForFree: true,
};

const capabilities = [
  {
    title: "Visual Schema Modeling",
    summary:
      "Interactive diagramming canvas with drag-and-drop entities, field definition, primary and foreign key mapping, and automatic relationship routing.",
  },
  {
    title: "Multi-Dialect SQL DDL Import",
    summary:
      "Paste existing CREATE TABLE statements from PostgreSQL, MySQL, SQLite, or SQL Server. ERD Forge parses schemas instantly without a connected database.",
  },
  {
    title: "SQL Query Lineage Analyzer",
    summary:
      "Inspect multi-CTE queries in your browser to trace table and column-level lineage, joins, and downstream impact across 9 SQL dialects including Snowflake and BigQuery.",
  },
  {
    title: "Local-First Privacy (OPFS)",
    summary:
      "Powered by SQLite on Origin Private File System (OPFS). Your schemas are stored inside your browser sandboxed storage — zero telemetry, zero server uploads.",
  },
  {
    title: "Diagram Export & Sharing",
    summary:
      "Export high-resolution PNG or vector SVG diagrams for architecture docs, pull requests, engineering RFCs, and documentation wikis.",
  },
  {
    title: "Offline-First PWA",
    summary:
      "Install ERD Forge as a desktop or mobile Progressive Web App. Continue modeling schemas without an active internet connection.",
  },
];

export default function ERDForgeLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageFrame>
        {/* ── Hero Section ── */}
        <section aria-labelledby="hero-heading" className="relative pt-4 md:pt-8">

          <h1
            id="hero-heading"
            className="display max-w-[16ch] text-[clamp(2.8rem,7.4vw,7.5rem)]"
          >
            ERD Forge.
            <span className="mt-5 block text-[0.42em] leading-tight tracking-tight text-soft">
              Database schema designer in your browser.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-soft md:text-xl">
            A free, local-first ERD modeling and SQL lineage tool that runs entirely
            on your device. No login. No database connection required. Your schema never
            touches a remote server.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/tools/erd-forge/app/"
              rel="noopener"
              className="button button-solid"
            >
              <span>Open ERD Forge</span>
            </a>

            <Link
              href="/tools/erd-forge/sql-lineage"
              className="button"
            >
              <span>SQL Lineage Analyzer</span>
            </Link>

            <a
              href="https://github.com/fobiddenai/erd-forge"
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              <span>GitHub</span>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-line pt-6 text-soft">
            <div>
              <span className="text-white/80">Storage:</span> In-Browser OPFS (SQLite)
            </div>
            <div>
              <span className="text-white/80">Lineage Dialects:</span> 9 Engines (Snowflake, BigQuery, Postgres...)
            </div>
            <div>
              <span className="text-white/80">Pricing:</span> 100% Free & Open Source
            </div>
          </div>
        </section>

        <Image unoptimized preload src="/shots/erd-forge.webp" width={1470} height={786} alt="ERD Forge showing two linked tables, with the schema text beside them" className="mt-16 h-auto w-full rounded-2xl border border-line md:mt-24" />


        {/* ── Capabilities Section ── */}
        <section data-gap aria-labelledby="capabilities-heading">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2
                id="capabilities-heading"
                className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,4.25rem)]"
              >
                Everything you need to design and understand schemas.
              </h2>
            </div>
            <a
              href="/tools/erd-forge/app/"
              rel="noopener"
              className="text-sm text-soft transition-all duration-300 ease-out hover:text-white"
            >
              Launch canvas
            </a>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap) => (
              <article
                key={cap.title}
                className="border-t border-line pt-6"
              >
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {cap.title}
                </h3>
                <p className="mt-4 leading-relaxed text-soft">
                  {cap.summary}
                </p>
              </article>
            ))}
          </div>
        </section>


        {/* ── Privacy & Architecture ── */}
        <section data-gap
          aria-labelledby="privacy-heading"
          className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start"
        >
          <div>
            <h2
              id="privacy-heading"
              className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,4.25rem)]"
            >
              Your database structure is sensitive. Keep it local.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-soft">
            <p>
              Many online database tools require uploading your DDL or connecting your
              live database credentials to their cloud infrastructure. For proprietary
              schemas and production workloads, this creates unnecessary compliance and
              security exposure.
            </p>
            <p>
              ERD Forge executes WebAssembly-compiled SQLite directly inside your browser.
              Tables, foreign keys, and lineage maps are stored in your private browser sandbox
              via the Origin Private File System (OPFS). No data is sent over the network,
              and no login is ever requested.
            </p>
          </div>
        </section>


        {/* ── Attribution / Studio Callout ── */}
        <section data-gap
          aria-labelledby="built-by-heading"
          className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end"
        >
          <div>
            <h2
              id="built-by-heading"
              className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,4.25rem)]"
            >
              Built by Forbidden AI.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">
              ERD Forge was designed and built by{" "}
              <Link
                href="/"
                className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
              >
                Forbidden AI
              </Link>
              , a software studio in India that builds production software, AI integrations,
              and internal tools. We open-source tools when we build something we use ourselves.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row md:justify-end">
            <a
              href="/tools/erd-forge/app/"
              rel="noopener"
              className="button button-solid"
            >
              <span>Launch ERD Forge</span>
            </a>
            <Link
              href="/contact"
              className="button"
            >
              <span>Contact Studio</span>
            </Link>
          </div>
        </section>
      </PageFrame>
    </>
  );
}
