import { useId } from "react";

/** The 403 mark as a vector, traced from the logo artwork. */
export function Mark({ className, title }: { className?: string; title?: string }) {
  const id = useId();
  return (
    <svg viewBox="124 404 998 392" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#a9b4ff" />
          <stop offset="1" stopColor="#b77bff" />
        </linearGradient>
        <mask id={`${id}m`}>
          <path fill="#fff" d="M400 380h440v440H400z" />
          <path stroke="#000" strokeWidth="51" d="M400 819 860 368" />
        </mask>
      </defs>
      <g fill={`url(#${id}g)`}>
        <path d="M413 462v271a40 40 0 0 1-40 40H172a40 40 0 0 1-40-40v-57a40 40 0 0 1 11.400-28L344.400 434A40 40 0 0 1 413 462Z" />
        <circle cx="620" cy="600" r="186" mask={`url(#${id}m)`} />
        <path d="M850 422h178a79 79 0 0 1 0 158H904a79 79 0 0 1-79-79v-54a25 25 0 0 1 25-25Z" />
        <path d="M900 594h123a91 91 0 0 1 0 182H850a25 25 0 0 1-25-25v-82a75 75 0 0 1 75-75Z" />
      </g>
    </svg>
  );
}
