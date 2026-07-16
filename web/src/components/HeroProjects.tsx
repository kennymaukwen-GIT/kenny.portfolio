"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { HeroItem } from "@/lib/portfolio";

function SplitCategoryCell({ slug, item }: { slug: string; item: HeroItem }) {
  return (
    <div className="hero-proj hero-proj-split">
      {item.img && <img src={item.img} alt={item.name} />}
      <div className="split-zones">
        {item.subItems!.map((s, j) =>
          s.slug ? (
            <Link
              key={j}
              href={`/work/${slug}/${s.slug}`}
              className={`split-zone${s.solid ? " split-zone-solid" : ""}`}
            >
              {s.img && <img className="sz-bg" src={s.img} alt={s.title} />}
              <span className="sz-frost" />
              <span className="sz-title">{s.title}</span>
            </Link>
          ) : (
            <div
              key={j}
              className={`split-zone split-soon${
                s.solid ? " split-zone-solid" : ""
              }`}
            >
              {s.img && <img className="sz-bg" src={s.img} alt={s.title} />}
              <span className="sz-frost" />
              <span className="sz-title">{s.title}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default function HeroProjects({
  slug,
  items,
  variant = "projects",
}: {
  slug: string;
  items: HeroItem[];
  variant?: "projects" | "categories" | "comingsoon";
}) {
  const router = useRouter();
  const [open, setOpen] = useState<number | null>(null);
  const active = open !== null ? items[open] : null;
  const isCategories = variant === "categories";
  const isSoon = variant === "comingsoon";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className={`hero-projects${isCategories ? " hero-cats" : ""}`}>
        {items.map((h, i) => {
          const soon = isSoon || h.comingSoon;
          return h.subItems ? (
            <SplitCategoryCell key={i} slug={slug} item={h} />
          ) : (
          <div
            className={`hero-proj${soon ? " hero-proj-soon" : ""}`}
            key={i}
          >
            {soon ? (
              <span className="hp-soon">TO BE CONTINUED</span>
            ) : (
              <>
            <img src={h.img} alt={h.name} />
            <span className="hero-proj-cap">
              {isCategories ? (
                <>
                  <span className="hp-num">{h.label}</span>
                  <span className="hp-catname">{h.name}</span>
                  <span className="hp-catdesc">{h.category}</span>
                  <span className="hp-actions">
                    <button
                      type="button"
                      className="hp-cta"
                      onClick={() => router.push(`/work/${slug}/${h.slug}`)}
                    >
                      VIEW PROJECTS
                    </button>
                  </span>
                </>
              ) : (
                <>
                  <span className="hp-label">{h.label}</span>
                  <span className="hp-line">NAME: {h.name}</span>
                  <span className="hp-line">CATEGORY: {h.category}</span>
                  <span className="hp-line">DATE: {h.date}</span>
                  <span className="hp-actions">
                    <button
                      type="button"
                      className="hp-cta"
                      onClick={() => router.push(`/work/${slug}/${h.slug}`)}
                    >
                      VIEW PROJECT
                    </button>
                    {h.learning && (
                      <button
                        type="button"
                        className="hp-cta"
                        onClick={() => setOpen(i)}
                      >
                        LEARNING OUTCOME
                      </button>
                    )}
                  </span>
                </>
              )}
            </span>
              </>
            )}
          </div>
          );
        })}
      </div>

      <div
        className={`lo-overlay${active ? " open" : ""}`}
        onClick={() => setOpen(null)}
        aria-hidden={!active}
      >
        <aside className="lo-panel" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="lo-close"
            onClick={() => setOpen(null)}
            aria-label="Close"
          >
            ×
          </button>
          {active?.learning && (
            <>
              <header className="lo-head">
                <span className="lo-eyebrow">
                  {active.label} · {active.name}
                </span>
                <h2 className="lo-title">LEARNING OUTCOME</h2>
              </header>
              <p className="lo-lead">{active.learning.lead}</p>
              <ol className="lo-list">
                {active.learning.points.map((pt, j) => (
                  <li key={j}>
                    <span className="lo-num">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span className="lo-text">
                      <strong className="lo-head-pt">{pt.head}</strong>
                      <span className="lo-body">{pt.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
