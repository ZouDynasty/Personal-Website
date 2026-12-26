"use client";

import { site } from "@/lib/site";
import { StickyNote } from "./sticky-note";

function TiktokLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
    </svg>
  );
}

export function TiktokNote() {
  const { handle, href } = site.life.tiktok;

  return (
    <div className="shrink-0 pt-5 md:pt-0">
      <StickyNote color="rose" rotate={-2} delay={0.15} className="w-fit">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col items-center gap-3 px-3 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <TiktokLogo className="size-12 transition-transform group-hover:-translate-y-0.5" />
          <span className="flex items-center gap-1 text-2xl font-bold underline decoration-2 underline-offset-4">
            {"@"}
            {handle}
            <span aria-hidden="true" className="text-lg no-underline">
              {"\u2197"}
            </span>
          </span>
          <span className="sr-only">on TikTok (opens in a new tab)</span>
        </a>
      </StickyNote>
    </div>
  );
}
