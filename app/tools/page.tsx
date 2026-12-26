import type { Metadata } from "next";
import { PageFrame, PageIntro } from "@/components/PageIntro";
import { ToolShowcase } from "@/components/ToolShowcase";

export const metadata: Metadata = {
  title: "Tools",
  description: "Software made by Forbidden AI: Vanik, GST billing for small shops, and ERD Forge, a free database designer that runs in your browser.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <PageFrame>
      <PageIntro title="Our tools" lede="Software we make and run ourselves. Your work stays on your own device unless you choose otherwise." />
      <div className="mt-16 md:mt-24"><ToolShowcase level="h2" /></div>
    </PageFrame>
  );
}
