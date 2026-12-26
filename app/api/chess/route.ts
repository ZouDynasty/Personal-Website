import { cacheLife } from "next/cache";
import { site } from "@/lib/site";

type ChessStat = { last?: { rating?: number }; best?: { rating?: number } };
type ChessStats = Partial<Record<"chess_rapid" | "chess_blitz" | "chess_bullet", ChessStat>>;
type ChessProfile = { url?: string };

const FORMATS = [
  { key: "chess_rapid", label: "Rapid" },
  { key: "chess_blitz", label: "Blitz" },
  { key: "chess_bullet", label: "Bullet" },
] as const;

async function getChessData(username: string) {
  "use cache";
  cacheLife("hours");

  const base = `https://api.chess.com/pub/player/${encodeURIComponent(username)}`;
  const init = { headers: { "User-Agent": "raymond-zou-portfolio" } };

  const [profileRes, statsRes] = await Promise.all([fetch(base, init), fetch(`${base}/stats`, init)]);
  if (!statsRes.ok) throw new Error(`chess.com stats responded ${statsRes.status}`);

  const stats = (await statsRes.json()) as ChessStats;
  const profile = profileRes.ok ? ((await profileRes.json()) as ChessProfile) : {};

  const ratings = FORMATS.flatMap(({ key, label }) => {
    const current = stats[key]?.last?.rating;
    if (typeof current !== "number") return [];
    return [{ label, current, best: stats[key]?.best?.rating ?? null }];
  });

  return {
    username,
    profileUrl: profile.url ?? `https://www.chess.com/member/${username}`,
    ratings,
  };
}

export async function GET() {
  try {
    return Response.json(await getChessData(site.chess.username));
  } catch {
    return Response.json({ error: "Unable to load chess ratings" }, { status: 502 });
  }
}
