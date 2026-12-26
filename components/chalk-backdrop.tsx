const scribbles = [
  { text: "O(n log n)", className: "left-[4%] top-[18%] -rotate-6 text-3xl", delay: "0s" },
  { text: "f(x) = x² + 1", className: "left-[2%] top-[52%] rotate-3 text-2xl", delay: "-6s" },
  { text: "∑ 1/2ⁿ = 1", className: "left-[5%] top-[82%] -rotate-2 text-2xl", delay: "-11s" },
  { text: "λx. x x", className: "right-[4%] top-[30%] rotate-6 text-3xl", delay: "-3s" },
  { text: "a² + b² = c²", className: "right-[2%] top-[62%] -rotate-3 text-2xl", delay: "-9s" },
  { text: "while (true) { learn() }", className: "right-[6%] top-[88%] rotate-2 text-xl", delay: "-14s" },
];

export function ChalkBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="chalk-lamp absolute inset-0" />
      <div className="chalk-grain absolute inset-0" />
      <div className="hidden md:block">
        {scribbles.map((s) => (
          <span
            key={s.text}
            className={`chalk-scribble absolute whitespace-nowrap font-hand ${s.className}`}
            style={{ animationDelay: s.delay }}
          >
            {s.text}
          </span>
        ))}
      </div>
    </div>
  );
}
