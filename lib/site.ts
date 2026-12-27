import { vanikHome, vanikPages } from "./vanik";

export const site = {
  name: "Forbidden AI",
  legalName: "ForbiddenAI",
  url: "https://www.forbiddenai.in",
  email: "support@forbiddenai.in",
  location: "India · working worldwide",
  tagline: "Built for what’s forbidden",
  lede: "We make software and AI for the work others turn away. Built in India, used anywhere.",
  description:
    "Forbidden AI is a small studio in India that designs, builds, and advises on software and AI for teams anywhere. We refuse hype, unsafe shortcuts, and theatre.",
} as const;

export const nav = [
  { href: "/tools", label: "Tools" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** ERD Forge itself stays on www: it keeps diagrams in the browser per address, so moving it would hide people's saved work. */
export const erdForgeApp = `${site.url}/tools/erd-forge/app/`;

/** Change this when page content changes; a date that moves on every build teaches crawlers to ignore it. */
export const pagesUpdated = "2026-12-27";

/**
 * Everything we publish. Add a tool here and it appears on the home page, /tools and the footer.
 * `href` is its public address; `path` is where its pages sit in app/. `pages` are the addresses under `href`,
 * and next.config.ts, proxy.ts and the tool's sitemap.ts all follow them.
 */
export const tools = [
  {
    slug: "vanik",
    name: "Vanik",
    host: "vanik.forbiddenai.in",
    href: "https://vanik.forbiddenai.in",
    path: "/tools/vanik",
    pages: ["", ...vanikPages.map((page) => `/${page.slug}`)],
    nav: vanikPages.slice(0, 3).map((page) => ({ href: `${vanikHome}/${page.slug}`, label: page.label })),
    status: "Coming soon",
    line: "Your business in your hand, next to Tally",
    description:
      "GST bills, udhaar, stock and daily cash on your phone, with the entries sent on to Tally. Works without internet, in English, Hindi, Marathi and Gujarati.",
  },
  {
    slug: "erd-forge",
    name: "ERD Forge",
    host: "erd-forge.forbiddenai.in",
    href: "https://erd-forge.forbiddenai.in",
    path: "/tools/erd-forge",
    pages: ["", "/sql-lineage"],
    nav: [
      { href: "https://erd-forge.forbiddenai.in/sql-lineage", label: "SQL lineage" },
      { href: erdForgeApp, label: "Open the app" },
    ],
    status: "Free and open source",
    line: "Database design in your browser",
    description:
      "Draw schemas, import SQL and trace where a column comes from. No account, and nothing leaves your device.",
  },
] as const;

export const practices = [
  {
    slug: "software",
    title: "Software",
    summary:
      "Production web apps, internals, and the unglamorous systems that actually run a company.",
    takeOn: [
      "Web products and customer-facing apps",
      "Internal tools, dashboards, and workflows",
      "APIs, backends, and integrations that have to stay up",
    ],
    leave: [
      "Throwaway prototypes dressed up as launches",
      "Rebuilds with no owner on your side",
    ],
  },
  {
    slug: "consulting",
    title: "Consulting",
    summary:
      "Written scope, architecture, and product advice, before anyone opens an editor.",
    takeOn: [
      "Architecture and build-vs-buy decisions",
      "Product definition when the brief is still muddy",
      "Reviews of what you already have, without a sales pitch attached",
    ],
    leave: [
      "Open-ended retainers with no artifact",
      "Strategy decks that expire in a week",
    ],
  },
  {
    slug: "ai",
    title: "AI",
    summary:
      "Agents, automation, and product features, only where they earn their keep.",
    takeOn: [
      "AI inside a real product, not a demo",
      "Automation that replaces a known, painful step",
      "Honest assessment of where a model does not belong",
    ],
    leave: [
      "Chatbots for the sake of having a chatbot",
      "“AI transformation” with no system at the end",
    ],
  },
] as const;

export const approachSteps = [
  {
    title: "Scope",
    body: "We pin down the real problem and the smallest thing that solves it. You get a written proposal with milestones before anything starts.",
  },
  {
    title: "Build",
    body: "Working software you can click, every week, not in a status deck. If something is late or wrong, you see it while it is still cheap to change.",
  },
  {
    title: "Ship",
    body: "We deploy, hand over cleanly, and you own the code and the repo. Stay on for the next iteration if you want. Leave any time if you don’t.",
  },
] as const;

export function toolSitemap(slug: (typeof tools)[number]["slug"]) {
  return tools
    .filter((tool) => tool.slug === slug)
    .flatMap((tool) => tool.pages.map((page) => ({ url: `${tool.href}${page}`, lastModified: pagesUpdated })));
}
