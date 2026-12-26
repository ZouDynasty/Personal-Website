"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { AboutPanel } from "./about-panel";
import { LifePanel } from "./life-panel";
import { ProjectsPanel } from "./projects-panel";

const TABS = [
  { id: "about", label: "About Me", color: "var(--tab-about)" },
  { id: "life", label: "Life Outside School", color: "var(--tab-life)" },
  { id: "projects", label: "Projects", color: "var(--tab-projects)" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const subscribeToHash = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};

function resolveTab(hash: string): TabId {
  return TABS.find((tab) => `#${tab.id}` === hash)?.id ?? "about";
}

export function PortfolioTabs() {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const active = resolveTab(hash);
  const activeTab = TABS.find((tab) => tab.id === active) ?? TABS[0];
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (id: TabId) => {
    window.history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = TABS.findIndex((tab) => tab.id === active);
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + step + TABS.length) % TABS.length;
    select(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col"
    >
      <div
        role="tablist"
        aria-label="Portfolio sections"
        onKeyDown={onKeyDown}
        className="flex items-end gap-1 pl-3 sm:gap-2 sm:pl-6"
      >
        {TABS.map((tab, index) => {
          const isActive = tab.id === active;
          return (
            <motion.button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(tab.id)}
              initial={{ y: 40 }}
              animate={{ y: isActive ? 0 : 8 }}
              whileHover={isActive ? undefined : { y: 2 }}
              transition={{ type: "spring", stiffness: 420, damping: 28, delay: isActive ? 0 : 0 }}
              style={{ backgroundColor: tab.color }}
              className={`relative rounded-t-xl px-3 pt-2 pb-3 text-base leading-tight font-bold text-ink shadow-[0_-2px_6px_rgb(0_0_0/0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pencil sm:px-6 sm:text-xl ${
                isActive ? "z-10" : "opacity-85 hover:opacity-100"
              }`}
            >
              {tab.label}
            </motion.button>
          );
        })}
      </div>

      <div className="relative -mt-2 overflow-hidden rounded-lg shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)]">
        <motion.div
          aria-hidden="true"
          animate={{ backgroundColor: activeTab.color }}
          transition={{ duration: 0.35 }}
          className="h-3"
        />
        <div className="graph-paper relative min-h-[34rem] text-ink">
          <div aria-hidden="true" className="absolute inset-y-0 left-6 w-px bg-redline/50 sm:left-12" />
          <div className="py-10 pr-5 pl-10 sm:pr-12 sm:pl-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                id={`panel-${active}`}
                role="tabpanel"
                aria-labelledby={`tab-${active}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="focus-visible:outline-none"
              >
                {active === "about" && <AboutPanel />}
                {active === "life" && <LifePanel />}
                {active === "projects" && <ProjectsPanel />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
