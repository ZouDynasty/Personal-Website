"use client";

import useSWR from "swr";
import { ChessModeIcon } from "./chess-icons";
import { StickyNote } from "./sticky-note";

type ChessData = {
  username: string;
  profileUrl: string;
  ratings: { label: string; current: number; best: number | null }[];
};

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to load");
  return (await res.json()) as ChessData;
};

type Rating = { label: string; current?: number; best?: number | null };

const placeholders: Rating[] = [{ label: "Rapid" }, { label: "Blitz" }, { label: "Bullet" }];
const noteStyles = [
  { color: "chess-green", rotate: -3 },
  { color: "chess-light", rotate: 2 },
  { color: "chess-green", rotate: -1.5 },
] as const;

export function ChessRatings() {
  const { data, error, isLoading } = useSWR("/api/chess", fetcher, { revalidateOnFocus: false });

  if (error) {
    return <p className="text-sm text-muted-foreground">Live ratings are unavailable right now.</p>;
  }

  return (
    <div className="flex shrink-0 flex-col gap-4 pt-5 md:pt-0">
      <dl className="flex gap-3 sm:gap-5" aria-busy={isLoading}>
        {(data?.ratings ?? placeholders).map((r: Rating, i) => {
          const style = noteStyles[i % noteStyles.length];
          return (
            <StickyNote
              key={r.label}
              color={style.color}
              rotate={style.rotate}
              delay={0.15 + i * 0.1}
              className="flex size-22 flex-col items-center justify-center gap-0.5 text-center sm:size-32"
            >
              <dt className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest">
                <ChessModeIcon mode={r.label} className="size-3.5 shrink-0 sm:size-4" />
                {r.label}
              </dt>
              <dd className="text-2xl font-bold tabular-nums sm:text-3xl">
                {r.current ?? <span className="inline-block h-8 w-16 animate-pulse rounded bg-ink/15" />}
              </dd>
              {r.best ? <dd className="text-xs">best {r.best}</dd> : null}
            </StickyNote>
          );
        })}
      </dl>
      {data ? (
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="w-fit text-sm font-bold underline decoration-chess-green decoration-2 underline-offset-4 hover:text-accent"
        >
          {"Challenge @"}
          {data.username} on chess.com
        </a>
      ) : null}
    </div>
  );
}
