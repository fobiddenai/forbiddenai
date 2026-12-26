import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/Mark";
import { PageFrame } from "@/components/PageIntro";

// Next adds noindex itself; saying it here replaces the "index" from the layout.
export const metadata: Metadata = { title: "Not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageFrame>
      <Mark className="mb-12 h-auto w-[min(60vw,20rem)]" />
      <h1 className="display text-[clamp(2.8rem,7.4vw,7.5rem)]">This page is forbidden.</h1>
      <p className="mt-6 text-lg text-soft">Or it never existed. Either way, it is not here.</p>
      <Link href="/" className="button button-solid mt-10">Go to the home page</Link>
    </PageFrame>
  );
}
