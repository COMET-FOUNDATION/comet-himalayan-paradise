import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUp, MapPin } from "lucide-react";
import { documents, association, address, type Block } from "./content";
import { Contents, PrintButton } from "./Contents";
import styles from "./bylaws.module.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--bylaws-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CHP Bylaws",
  description: "Read the Memorandum and Articles and By-Laws of the CHP Himalayan Paradise Association in Nagroda, Pithoragarh.",
  alternates: { canonical: "https://www.thehimalayancamp.com/chp-enclave/bylaws" },
};

const outline = documents.map(({ title, sections }, part) => ({
  title,
  id: part === 0 ? "memorandum" : "articles",
  entries: sections.map(({ title }, index) => ({
    title,
    id: `${part === 0 ? "memorandum" : "article"}-${index + 1}`,
    number: index + 1,
  })),
}));

function Clause({ block }: { block: Block }) {
  switch (block.kind) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "heading":
      return <h4>{block.text}</h4>;
    case "objective":
      return (
        <p className={styles.objective}>
          <span>{block.number}</span> {block.text}
        </p>
      );
    case "signatures":
      return (
        <div className={styles.signatures}>
          {block.items.map((line) => <p key={line}>{line}</p>)}
        </div>
      );
    case "pending":
      return (
        <aside className={styles.pending} aria-label="Pending agreement">
          <p>{block.text}</p>
          {block.items && <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>}
        </aside>
      );
    case "numbered":
    case "bullets": {
      const List = block.kind === "numbered" ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              {item.startsWith("Need to agree") ? (
                <aside className={styles.pending} aria-label="Pending agreement">{item}</aside>
              ) : item}
            </li>
          ))}
        </List>
      );
    }
  }
}

export default function BylawsPage() {
  return (
    <div id="bylaws" className={`${display.variable} ${styles.page}`}>
      <div className={styles.hero}>
        <Image
          src="/images/exclusive-private-spaces/nri-community-hero.webp"
          alt=""
          fill
          sizes="100vw"
          priority
        />
        <div className={styles.wrap}>
          <Link className={styles.back} href="/chp-enclave#chp-bylaws">
            <ArrowLeft aria-hidden size={16} /> CHP Enclave
          </Link>
          <div className={styles.masthead}>
            <p className={styles.eyebrow}>{association}</p>
            <h1>CHP <em>Bylaws</em></h1>
            <p className={styles.address}>
              <MapPin size={16} strokeWidth={1.7} aria-hidden />
              <span><span className="sr-only">Address: </span>{address}</span>
            </p>
          </div>
        </div>
      </div>

      <div className={`${styles.wrap} ${styles.reader}`}>
        <Contents outline={outline} />
        <article className={styles.article} aria-label="Association documents">
          {documents.map(({ title, sections }, part) => (
            <div key={title} id={outline[part].id} className={styles.document}>
              <div className={styles.heading}>
                <div>
                  <p className={styles.eyebrow}>Document No. {part + 1}</p>
                  <h2>{title}</h2>
                </div>
                {part === 0 && <PrintButton />}
              </div>
              {sections.map(({ title, blocks }, index) => {
                const { id, number } = outline[part].entries[index];
                return (
                  <section
                    key={id}
                    id={id}
                    aria-labelledby={`${id}-heading`}
                    className={styles.section}
                    tabIndex={-1}
                  >
                    <h3 id={`${id}-heading`}><span>{number}.</span> {title}</h3>
                    {blocks.map((block, i) => <Clause key={i} block={block} />)}
                  </section>
                );
              })}
            </div>
          ))}
          <div className={styles.end}>
            <Link href="/chp-enclave#chp-bylaws"><ArrowLeft aria-hidden size={16} /> CHP Enclave</Link>
            <a href="#bylaws">Back to top <ArrowUp aria-hidden size={16} /></a>
          </div>
        </article>
      </div>
    </div>
  );
}
