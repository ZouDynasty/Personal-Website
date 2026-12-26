import { ChalkBackdrop } from "@/components/chalk-backdrop";
import { PortfolioTabs } from "@/components/portfolio/portfolio-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <ChalkBackdrop />
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-3 pb-12 sm:px-6">
        <PortfolioTabs />
      </main>
      <SiteFooter />
    </div>
  );
}
