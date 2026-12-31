"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, List, Printer, Search, X } from "lucide-react";
import styles from "./bylaws.module.css";

type Outline = {
  id: string;
  title: string;
  entries: { id: string; title: string; number: number }[];
}[];

export function PrintButton() {
  return (
    <button type="button" className={styles.print} onClick={() => window.print()}>
      <Printer size={16} strokeWidth={1.6} aria-hidden /> Print bylaws
    </button>
  );
}

export function Contents({ outline }: { outline: Outline }) {
  const [active, setActive] = useState(outline[0].entries[0].id);
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const desktop = useRef<HTMLDivElement>(null);
  const index = useRef<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const sections = outline.flatMap((part) =>
      part.entries.map(({ id }) => document.getElementById(id)!),
    );
    index.current = sections.map((element) => ({
      id: element.id,
      text: (element.textContent ?? "").toLowerCase().replace(/\s+/g, " "),
    }));

    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const offset = window.innerWidth < 960 ? 170 : 132;
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= offset);
      setActive((current ?? sections[0]).id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [outline]);

  useEffect(() => {
    const list = desktop.current?.querySelector("nav");
    const current = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !current || !list.clientHeight) return;
    const bounds = list.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    if (item.top < bounds.top || item.bottom > bounds.bottom) {
      list.scrollTop += item.top - bounds.top - list.clientHeight / 3;
    }
  }, [active, matches]);

  function search(value: string) {
    setQuery(value);
    const term = value.toLowerCase().trim().replace(/\s+/g, " ");
    setMatches(term ? index.current.filter((entry) => entry.text.includes(term)).map((entry) => entry.id) : null);
  }

  function navigate() {
    dialog.current?.close();
    search("");
  }

  const menu = (
    <>
      <div className={styles.search}>
        <Search size={17} strokeWidth={1.7} aria-hidden />
        <input
          aria-label="Search bylaws"
          placeholder="Search bylaws"
          value={query}
          onChange={(event) => search(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && matches?.length) {
              event.preventDefault();
              const id = matches[0];
              navigate();
              window.location.hash = id;
            }
          }}
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => search("")}>
            <X size={16} aria-hidden />
          </button>
        )}
      </div>
      <p className={styles.result} role="status">
        {matches && (matches.length ? `${matches.length} matching section${matches.length === 1 ? "" : "s"}` : "No matching sections. Try another word.")}
      </p>
      <nav aria-label="Bylaws contents">
        {outline.map(({ title, entries, id }) => {
          const filtered = matches ? entries.filter((entry) => matches.includes(entry.id)) : entries;
          if (!filtered.length) return null;
          return (
            <div key={id} className={styles.group}>
              <a href={`#${id}`} onClick={navigate} className={styles.groupTitle}>{title}</a>
              <ol>
                {filtered.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      aria-current={active === entry.id ? "location" : undefined}
                      onClick={navigate}
                    >
                      <span>{String(entry.number).padStart(2, "0")}</span>{entry.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      <div ref={desktop} className={styles.sidebar}>
        <h2>Contents</h2>
        {menu}
      </div>
      <div className={styles.toolbar}>
        <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <List size={18} aria-hidden /> Contents <ChevronDown size={14} aria-hidden />
        </button>
        <PrintButton />
      </div>
      <dialog
        className={styles.sheet}
        ref={dialog}
        aria-label="Bylaws contents"
        onClose={() => search("")}
      >
        <div className={styles.sheetBody}>
          <div className={styles.sheetTitle}>
            <h2>Contents</h2>
            <button type="button" aria-label="Close contents" onClick={() => dialog.current?.close()}>
              <X aria-hidden />
            </button>
          </div>
          {menu}
        </div>
      </dialog>
    </>
  );
}
