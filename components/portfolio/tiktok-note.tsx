"use client";

import { site } from "@/lib/site";
import { StickyNote } from "./sticky-note";

export function TiktokNote() {
  const { handle, href, followers, likes } = site.life.tiktok;

  return (
    <div className="shrink-0 pt-5 md:pt-0">
      <StickyNote color="rose" rotate={-2} delay={0.15} className="w-fit">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col gap-2 px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-accent">On TikTok</span>
          <span className="text-2xl font-bold">
            {"@"}
            {handle}
          </span>
          <span className="flex gap-6">
            <span className="flex flex-col">
              <span className="text-2xl font-bold tabular-nums">{followers}</span>
              <span className="text-sm">followers</span>
            </span>
            <span className="flex flex-col">
              <span className="text-2xl font-bold tabular-nums">{likes}</span>
              <span className="text-sm">likes</span>
            </span>
          </span>
          <span className="text-sm font-bold underline decoration-2 underline-offset-4">
            {"tiktok.com/@"}
            {handle}
          </span>
        </a>
      </StickyNote>
    </div>
  );
}
