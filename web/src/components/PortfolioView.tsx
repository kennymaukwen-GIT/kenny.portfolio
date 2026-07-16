"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/portfolio";

// placeholder works per category until real project data is supplied
const placeholderImgs = [
  "/img/inner-hero1.png",
  "/img/inner-hero2.png",
  "/img/inner-hero3.png",
  "/img/rel1.png",
  "/img/rel2.png",
  "/img/rel3.png",
  "/img/rel4.png",
];

function worksFor(slug: string, cover: string) {
  const items = [cover, ...placeholderImgs];
  return items.slice(0, 6).map((img, i) => ({
    img,
    title: i === 0 ? "待補：作品名稱" : "待補：作品名稱",
    year: "待補",
    slug,
  }));
}

type WorkCard = { img?: string; title: string; href: string };

// flatten a category's hero items (and their split sub-items) into cards
// that mirror the detail pages, so /portfolio stays in sync.
function cardsFor(p: Project): WorkCard[] {
  const out: WorkCard[] = [];
  for (const h of p.heroItems) {
    if (h.subItems) {
      for (const s of h.subItems) {
        out.push({
          img: s.img || h.img || undefined,
          title: s.title,
          href: `/work/${p.slug}/${s.slug ?? ""}?from=portfolio`,
        });
      }
    } else {
      out.push({
        img: h.img || undefined,
        title: h.name,
        href: `/work/${p.slug}/${h.slug}?from=portfolio`,
      });
    }
  }
  return out;
}

const syncedCategories = ["architecture", "urban-design", "side-development"];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function PortfolioView() {
  return (
    <div className="portfolio">
      <header className="pf-head">
        <span className="pf-eyebrow">PORTFOLIO</span>
        <h1>PROJECTS</h1>
        <p>
          A complete collection of architecture, urban design, personal
          experiments and professional internship work.
        </p>
      </header>

      {projects.map((p) => {
        const works = worksFor(p.slug, p.cover);
        const isSynced = syncedCategories.includes(p.slug);
        return (
          <section key={p.slug} className="pf-category" id={p.slug}>
            <div className="pf-cat-head">
              <span className="pf-num">{p.num}</span>
              <h2>{p.category}</h2>
              <Link
                href={`/work/${p.slug}?from=portfolio`}
                className="pf-cat-link"
              >
                VIEW CATEGORY →
              </Link>
            </div>

            {isSynced ? (
              <div className="pf-works">
                {cardsFor(p).map((c, i) => (
                  <motion.div
                    key={i}
                    className="pf-work-card"
                    variants={reveal}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <Link href={c.href}>
                      <div className="pf-work-img">
                        {c.img && <img src={c.img} alt={c.title} />}
                        <span className="pf-hover-cta">{c.title}</span>
                      </div>
                      <div className="pf-item-meta">
                        <span className="t">{c.title}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="pf-masonry">
                {works.map((w, i) => (
                  <motion.div
                    key={i}
                    className="pf-item"
                    variants={reveal}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <Link href={`/work/${w.slug}?from=portfolio`}>
                      <div className="pf-item-img">
                        <img src={w.img} alt={w.title} />
                        <span className="pf-hover-cta">{w.title}</span>
                      </div>
                      <div className="pf-item-meta">
                        <span className="t">{w.title}</span>
                        <span className="y">{w.year}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
