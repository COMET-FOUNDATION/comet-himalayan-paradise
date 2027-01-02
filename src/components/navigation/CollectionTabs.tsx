"use client";

import { useSearchParams } from "next/navigation";
import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tab = { id: string; label: string; content: ReactNode };

export function CollectionTabs({ title, tabs }: { title: string; tabs: Tab[] }) {
  const requested = useSearchParams().get("tab");
  const active = Math.max(0, tabs.findIndex(({ id }) => id === requested));
  const container = useRef<HTMLDivElement>(null);

  function select(index: number) {
    if (index === active) return;

    const url = new URL(window.location.href);
    url.hash = "";
    if (index === 0) url.searchParams.delete("tab");
    else url.searchParams.set("tab", tabs[index].id);
    window.history.pushState(null, "", url);

    // The tabs stay available while reading long sections. Start a new
    // selection at its first paragraph without moving the hero into view.
    const root = container.current;
    if (root && root.getBoundingClientRect().top < 60) {
      root.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    document.getElementById(`tab-${tabs[next].id}`)?.focus({ preventScroll: true });
    select(next);
  }

  return (
    <div ref={container} className="scroll-mt-16">
      <div className="sticky top-16 z-30 border-b border-stone-200 bg-white shadow-sm min-[1100px]:max-[1221px]:top-14 min-[1221px]:max-[1351px]:top-[60px]">
        <div
          role="tablist"
          aria-label={title}
          className={cn(
            "mx-auto grid px-1 sm:px-5",
            tabs.length === 4
              ? "max-w-6xl grid-cols-2 sm:grid-cols-4 max-sm:[&>button]:min-h-14 max-sm:[&>button]:py-2 max-sm:[&>button]:text-sm"
              : "max-w-4xl grid-cols-3",
          )}
        >
          {tabs.map(({ id, label }, index) => (
            <button
              type="button"
              role="tab"
              key={id}
              id={`tab-${id}`}
              aria-controls={`panel-${id}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => navigate(event, index)}
              className="min-h-16 cursor-pointer text-balance border-b-[3px] border-transparent px-1 py-3 text-[clamp(.72rem,3vw,.9rem)] font-semibold leading-snug text-stone-600 transition-colors hover:bg-stone-50 hover:text-emerald-950 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-emerald-800 aria-selected:border-[#bd6834] aria-selected:bg-[#f5f8f4] aria-selected:text-[#174535] sm:text-base"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {/* Keep each form mounted so visitors can compare tabs without losing input. */}
      {tabs.map(({ id, content }, index) => (
        <div
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={active !== index}
          tabIndex={0}
          className="scroll-mt-36 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-700 [&_section[id]]:scroll-mt-40!"
        >
          {content}
        </div>
      ))}
    </div>
  );
}
