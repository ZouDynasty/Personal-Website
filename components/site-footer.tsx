import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-4xl px-4 pb-10 text-base text-paper/55 sm:px-6">
      <p>
        {"© "}
        {site.copyrightYear} {site.name}
      </p>
    </footer>
  );
}
