import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 pt-12 pb-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
      <h1 className="relative w-fit text-5xl leading-none font-bold text-paper sm:text-6xl">
        {site.name}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 20"
          preserveAspectRatio="none"
          className="absolute -bottom-4 left-0 h-4 w-full overflow-visible"
        >
          <path
            d="M2 12 C 60 4, 120 18, 180 9 S 270 6, 298 11"
            pathLength={1}
            fill="none"
            stroke="var(--redline)"
            strokeWidth="3"
            strokeLinecap="round"
            className="draw-once"
          />
        </svg>
      </h1>

      <nav aria-label="Social links">
        <ul className="flex flex-wrap gap-3">
          {site.links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="inline-flex items-center rounded-lg bg-paper px-4 py-1.5 text-lg font-bold text-ink shadow-[0_3px_0_0_var(--pencil)] transition-transform hover:-translate-y-0.5 hover:-rotate-1 hover:bg-note-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pencil"
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
