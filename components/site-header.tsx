import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-10 pb-10 sm:px-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-1">
        <p className="font-mono text-sm text-primary">{"// hello, world"}</p>
        <h1 className="relative w-fit font-hand text-6xl leading-none font-bold sm:text-7xl">
          {site.name}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 20"
            preserveAspectRatio="none"
            className="absolute -bottom-3 left-0 h-4 w-full overflow-visible"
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
        <p className="pt-4 text-sm text-muted-foreground text-pretty sm:text-base">
          {site.role}
        </p>
      </div>

      <nav aria-label="Social links">
        <ul className="flex flex-wrap gap-2">
          {site.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1 rounded-md border border-ink bg-paper px-3 py-1.5 text-sm shadow-[3px_3px_0_0_var(--ink)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
                <span aria-hidden="true" className="text-primary">
                  {"↗"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
