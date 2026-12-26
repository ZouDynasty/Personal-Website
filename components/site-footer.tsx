import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 pb-10 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
      <p>
        {"© "}
        {site.copyrightYear} {site.name}. Drawn with a compass and a compiler.
      </p>
      <p className="font-hand text-xl text-primary">
        {"psst — click anywhere on the paper"}
      </p>
    </footer>
  );
}
