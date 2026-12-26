"use client";

import useSWR from "swr";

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

export function ChessRatings() {
  const { data, error, isLoading } = useSWR("/api/chess", fetcher, { revalidateOnFocus: false });

  if (error) {
    return <p className="text-sm text-muted-foreground">Live ratings are unavailable right now.</p>;
  }

  return (
    <div className="flex flex-col gap-3 pt-2">
      <dl className="flex flex-wrap gap-3" aria-busy={isLoading}>
        {(data?.ratings ?? [{ label: "Rapid" }, { label: "Blitz" }, { label: "Bullet" }]).map((r) => (
          <div
            key={r.label}
            className="flex min-w-28 flex-col items-center gap-0.5 rounded-md border-2 border-ink/15 bg-card px-4 py-2"
          >
            <dt className="text-xs font-bold uppercase tracking-widest text-accent">{r.label}</dt>
            <dd className="text-2xl font-bold tabular-nums">
              {"current" in r ? r.current : <span className="inline-block h-7 w-14 animate-pulse rounded bg-ink/10" />}
            </dd>
            {"best" in r && r.best ? (
              <dd className="text-xs text-muted-foreground">best {r.best}</dd>
            ) : null}
          </div>
        ))}
      </dl>
      {data ? (
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="w-fit text-sm font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
        >
          {"@"}
          {data.username} on chess.com
        </a>
      ) : null}
    </div>
  );
}
