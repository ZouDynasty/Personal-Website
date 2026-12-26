import { DraftingTable } from "@/components/desk/drafting-table";
import { GraphPaperOverlay } from "@/components/graph-paper-overlay";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <GraphPaperOverlay />
      <SiteHeader />
      <main className="flex-1 px-3 pb-12 sm:px-6">
        <DraftingTable />
      </main>
      <SiteFooter />
    </div>
  );
}
