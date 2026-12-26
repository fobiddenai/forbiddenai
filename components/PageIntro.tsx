import Link from "next/link";

export function PageIntro({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end">
      <h1 className="display text-[clamp(2.8rem,7.4vw,7.5rem)]">{title}</h1>
      {lede ? <p className="max-w-[46ch] text-lg leading-relaxed text-soft">{lede}</p> : null}
    </header>
  );
}

export function PageFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`frame pt-16 pb-24 md:pt-28 md:pb-36 ${className}`}>{children}</div>;
}

export function ContactLink() {
  return <Link href="/contact" className="button button-solid">Contact</Link>;
}
