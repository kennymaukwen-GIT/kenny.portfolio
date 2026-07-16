"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  MotionValue,
} from "framer-motion";
import { projects } from "@/lib/portfolio";

// initial stagger offset (px) per column for the PAGE2 -> PAGE3 transition
const stagger = [220, -70, 200, -70];
// final resting offset (px) — keep columns slightly off-parallel
const finalY = [10, -8, 4, -12];

function Column({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const p = projects[index];
  const [hovered, setHovered] = useState(false);
  // symmetric curve: staggered -> aligned -> (hold) -> staggered again
  const y = useTransform(
    progress,
    [0.28, 0.48, 0.76, 0.94],
    [stagger[index], finalY[index], finalY[index], stagger[index]]
  );
  const opacity = useTransform(
    progress,
    [0.16, 0.32, 0.82, 0.95],
    [0, 1, 1, 0]
  );
  // labels only show during the aligned hold window
  const labelOpacity = useTransform(
    progress,
    [0.46, 0.54, 0.74, 0.82],
    [0, 1, 1, 0]
  );

  return (
    <motion.div style={{ y, opacity }} className="col-wrap">
      <Link
        href={`/work/${p.slug}`}
        className="col"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {p.topLabel && (
          <motion.span style={{ opacity: labelOpacity }} className="cat">
            {p.topLabel}
          </motion.span>
        )}
        <div className="col-img">
          <img src={p.cover} alt={p.category} />
          <div className="col-hover">
            <span className="ch-title">{p.hoverLabel}</span>
            <span className="ch-btn">VIEW ALL</span>
          </div>
        </div>
        <motion.span
          style={{ opacity: hovered ? 0 : labelOpacity }}
          className={`num${p.num.length > 2 ? " num-wide" : ""}`}
        >
          {p.num}
        </motion.span>
      </Link>
    </motion.div>
  );
}

export default function HomeStage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const introOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.22], [0, -80]);
  const introScale = useTransform(scrollYProgress, [0, 0.22], [1, 0.92]);

  const [inAbout, setInAbout] = useState(false);
  useEffect(() => {
    const el = document.getElementById("about");
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setInAbout(e.isIntersecting && e.intersectionRatio > 0.2),
      { threshold: [0, 0.2, 0.5] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // page 1 (intro) -> page 2 once the columns have assembled into the aligned view
  const [aligned, setAligned] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setAligned(v >= 0.4);
  });

  // phase: 1 = intro, 2 = aligned projects view, 3 = about
  const phase = inAbout ? 3 : aligned ? 2 : 1;
  const label = phase === 2 ? "ABOUT ME" : "MY PROJECTS";
  const arrow = phase === 3 ? "↑" : "↓";

  // scroll to the aligned "page 2" (within the hold window)
  const goPage2 = (behavior: ScrollBehavior = "smooth") => {
    const el = ref.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.58;
    window.scrollTo({ top, behavior });
  };

  // arriving from "BACK TO PORTFOLIO" → land on the aligned projects view.
  // Next client-nav scrolls to top and the scroll-root height settles a frame
  // late, so lock to the aligned target every frame for a short window.
  useEffect(() => {
    if (sessionStorage.getItem("goProjects") !== "1") return;
    sessionStorage.removeItem("goProjects");
    // self-terminating 700ms loop; no cleanup so React StrictMode's
    // double-invoke can't cancel the only run that consumed the flag.
    const start = performance.now();
    const lock = (now: number) => {
      const el = ref.current;
      if (el) {
        const top =
          el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.58;
        window.scrollTo({ top, behavior: "auto" });
      }
      if (now - start < 700) requestAnimationFrame(lock);
    };
    requestAnimationFrame(lock);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const goAbout = () =>
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  const onClick = phase === 2 ? goAbout : () => goPage2();

  return (
    <>
      <div className="scroll-root" ref={ref} id="work">
        <div className="stage">
          <motion.div
            className="intro"
            style={{ opacity: introOpacity, y: introY, scale: introScale, top: "38%" }}
          >
            <h1>
              ARCHITECTURE &amp;
              <br />URBAN DESIGN
            </h1>
            <p>SHENG-HAN HSIEH (KENNY) — E-PORTFOLIO · SCROLL ↓</p>
          </motion.div>

          <div className="columns">
            {projects.map((_, i) => (
              <Column key={i} index={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>

      <button type="button" className="about-me" onClick={onClick}>
        <span>{label}</span>
        <span className="circle">{arrow}</span>
      </button>
    </>
  );
}
