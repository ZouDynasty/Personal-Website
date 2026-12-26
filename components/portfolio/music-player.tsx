"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const tracks = site.life.tracks;

function Icon({ kind }: { kind: "play" | "pause" | "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      {kind === "play" && <path d="M8 5v14l11-7z" />}
      {kind === "pause" && <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
      {kind === "prev" && <path d="M6 5h2v14H6zM20 5v14L9 12z" />}
      {kind === "next" && <path d="M16 5h2v14h-2zM4 5v14l11-7z" />}
    </svg>
  );
}

function Headphones() {
  const draw = (delay: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.1, delay, ease: "easeInOut" as const },
  });

  return (
    <svg viewBox="0 0 160 200" className="h-48 w-36 shrink-0 text-ink" aria-hidden="true">
      <motion.path
        d="M2 184 C 50 190, 40 120, 80 104"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        {...draw(0.2)}
      />
      <motion.path
        d="M80 104 C 70 76, 40 66, 44 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        {...draw(1.1)}
      />
      <motion.path
        d="M80 104 C 96 76, 122 70, 116 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        {...draw(1.1)}
      />
      <rect x="75" y="98" width="10" height="14" rx="3" fill="currentColor" />
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.9, type: "spring", stiffness: 220, damping: 12 }}
        style={{ transformOrigin: "44px 30px" }}
      >
        <rect x="40" y="34" width="8" height="12" rx="3" fill="currentColor" />
        <circle cx="44" cy="26" r="13" fill="currentColor" />
        <circle cx="44" cy="26" r="6" className="fill-grid" />
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 220, damping: 12 }}
        style={{ transformOrigin: "116px 34px" }}
      >
        <rect x="112" y="38" width="8" height="12" rx="3" fill="currentColor" />
        <circle cx="116" cy="30" r="13" fill="currentColor" />
        <circle cx="116" cy="30" r="6" className="fill-grid" />
      </motion.g>
    </svg>
  );
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const count = tracks.length;
  const hasTracks = count > 0;
  const track = hasTracks ? tracks[index] : null;

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && playing) audio.play().catch(() => setPlaying(false));
  }, [index, playing]);

  const step = (dir: 1 | -1) => {
    if (!hasTracks) return;
    setProgress(0);
    setIndex((i) => (i + dir + count) % count);
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio || !hasTracks) return;
    if (audio.paused) setPlaying(true);
    else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="flex shrink-0 items-end pt-5 md:pt-0">
      <motion.div
        initial={{ opacity: 0, y: 16, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 160, damping: 16 }}
        className="relative flex w-56 flex-col gap-4 rounded-2xl bg-ink p-4 text-paper shadow-[0_14px_24px_-12px_rgba(0,0,0,0.55)]"
      >
        <div className="flex flex-col gap-2 rounded-lg bg-note-yellow p-3 text-ink">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
            <span>{playing ? "Now playing" : "Paused"}</span>
            <span className="tabular-nums">{hasTracks ? `${index + 1} / ${count}` : "0 / 0"}</span>
          </div>
          <div className="flex h-7 items-center gap-2">
            <p className="min-w-0 flex-1 truncate text-sm font-bold" aria-live="polite">
              {track ? track.title : "Tracks coming soon"}
            </p>
            <div className="flex h-5 items-end gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3].map((bar) => (
                <motion.span
                  key={bar}
                  className="w-1 rounded-sm bg-ink"
                  animate={playing ? { height: ["30%", "100%", "45%", "80%", "30%"] } : { height: "30%" }}
                  transition={playing ? { duration: 0.9, repeat: Infinity, delay: bar * 0.15 } : { duration: 0.3 }}
                />
              ))}
            </div>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-ink/15">
            <div className="h-full bg-accent transition-[width]" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!hasTracks}
            aria-label="Previous track"
            className="flex size-10 items-center justify-center rounded-full bg-paper/10 transition hover:bg-paper/20 disabled:opacity-40"
          >
            <Icon kind="prev" />
          </button>
          <button
            type="button"
            onClick={toggle}
            disabled={!hasTracks}
            aria-label={playing ? "Pause" : "Play"}
            className="flex size-12 items-center justify-center rounded-full bg-accent text-paper transition hover:brightness-110 disabled:opacity-40"
          >
            <Icon kind={playing ? "pause" : "play"} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!hasTracks}
            aria-label="Next track"
            className="flex size-10 items-center justify-center rounded-full bg-paper/10 transition hover:bg-paper/20 disabled:opacity-40"
          >
            <Icon kind="next" />
          </button>
        </div>

        <span aria-hidden="true" className="absolute -right-1.5 bottom-5 h-3 w-2 rounded-sm bg-grid" />

        {track ? (
          <audio
            ref={audioRef}
            src={track.src}
            preload="metadata"
            onEnded={() => step(1)}
            onTimeUpdate={(e) => {
              const a = e.currentTarget;
              setProgress(a.duration ? a.currentTime / a.duration : 0);
            }}
          />
        ) : null}
      </motion.div>
      <div className="-ml-1 mb-1">
        <Headphones />
      </div>
    </div>
  );
}
