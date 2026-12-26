import type { Metadata } from "next";
import { PageFrame, PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Inquiries to Forbidden AI are opening soon. This page will be the place to write to us.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageFrame>
      <PageIntro
        title="Inquiries open soon"
        lede="There is no email, no form, and no office on this page yet, because we do not have them yet. When a channel exists, it will replace this sentence."
      />
      <div data-gap className="grid gap-12 border-t border-line pt-10 md:grid-cols-2">
        <section>
          <h2 className="font-display text-3xl font-bold tracking-tight">What to expect</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-soft">
            A single place to start a conversation about software, consulting, or AI. Written, not a calendar link
            dumped on a stranger.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl font-bold tracking-tight">Until then</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-soft">
            Check this page. It will change when we can receive mail. We will not invent an address so the footer looks
            finished.
          </p>
        </section>
      </div>
    </PageFrame>
  );
}
