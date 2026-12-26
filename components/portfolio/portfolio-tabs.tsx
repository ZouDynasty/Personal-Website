"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { AboutPanel } from "./about-panel";
import { ProjectsPanel } from "./projects-panel";

const TABS = [
  { id: "about", label: "About me" },
  { id: "projects", label: "Projects" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const subscribeToHash = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};

export function PortfolioTabs() {
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => "",
  );
  const active: TabId = hash === "#projects" ? "projects" : "about";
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
    <div className="flex flex-col">
      <div role="tablist" aria-label="Portfolio sections" onKeyDown={onKeyDown} className="flex gap-1 pl-4 sm:pl-8">
        {TABS.map((tab, index) => {
          const isActive = tab.id === active;
          return (
            <button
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
              className={`relative rounded-t-lg px-5 pt-2 pb-1 font-hand text-2xl font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pencil sm:px-7 sm:text-3xl ${
                isActive ? "text-ink" : "bg-ink/5 text-ink/70 hover:bg-ink/10 hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-t-lg bg-paper"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        data-no-compass
        className="relative min-h-[36rem] overflow-hidden rounded-lg bg-paper text-ink shadow-[0_14px_30px_-14px_rgb(35_38_34/0.35)] ring-1 ring-ink/15"
      >
        <div aria-hidden="true" className="absolute inset-y-0 left-6 w-px bg-redline/60 sm:left-12" />
        <div className="py-10 pr-5 pl-10 sm:pr-10 sm:pl-20">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              id={`panel-${active}`}
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              tabIndex={0}
              initial={{ opacity: 0, x: 24, rotate: 0.4 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -24, rotate: -0.4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="focus-visible:outline-none"
            >
              {active === "about" ? <AboutPanel /> : <ProjectsPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
