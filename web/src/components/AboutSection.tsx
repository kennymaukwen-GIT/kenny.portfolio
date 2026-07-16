"use client";

import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const education = [
  {
    period: "2023 – 2024",
    title: "Year I · Architecture",
    note: "Chung Yuan Christian University",
  },
  {
    period: "2024 – 2025",
    title: "Year II · Urban Design",
    note: "Chung Yuan Christian University",
  },
  {
    period: "2025 – 2026",
    title: "Year III · Urban Design",
    note: "Oxford Brookes University",
  },
];

const experience = [
  {
    period: "2025",
    title: "PROMES Real Estate Co. Ltd",
    note: "Commercial real estate consultancy · promes-rec.com",
  },
];

const skills = [
  {
    group: "Expertise",
    items: [
      "Urban Design & Spatial Planning",
      "Architectural Design",
      "Concept Development",
      "Urban Analysis & Site Strategy",
      "Real Estate & Development",
      "Visual Communication",
    ],
  },
  {
    group: "Software",
    items: [
      "Illustrator",
      "Photoshop",
      "InDesign",
      "AutoCAD",
      "Rhino",
      "SketchUp",
      "D5 Render",
      "DaVinci Resolve",
    ],
  },
];

function Block({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`about-block ${className}`}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="about-grid">
        <aside className="about-left">
          <div className="about-portrait">
            <img src="/img/portrait.jpg" alt="Sheng-Han (Kenny) Hsieh" />
          </div>
          <span className="about-eyebrow">ABOUT ME</span>
          <h2 className="about-name">
            SHENG-HAN HSIEH
            <br />
            (KENNY)
          </h2>
          <p className="about-role">Urban Design &amp; Architecture</p>
          <ul className="about-contact">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                <path d="M3 6l9 6 9-6" />
              </svg>
              <a href="mailto:kennymaukwen@gmail.com">kennymaukwen@gmail.com</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 3.5h3l1.5 4.5-2 1.5a12 12 0 005.5 5.5l1.5-2 4.5 1.5v3a2 2 0 01-2 2A16 16 0 013 5.5a2 2 0 012-2z" />
              </svg>
              <a href="tel:+447707391793">+44 7707391793</a>
            </li>
          </ul>
        </aside>

        <div className="about-right">
          <Block>
            <h3>PROFILE</h3>
            <p className="about-lead">
              I am a student of Urban Design and Architecture with experience in
              spatial design and commercial real estate consultancy. My work
              focuses on analysing urban environments, developing clear
              concepts, and translating ideas into practical design strategies. I
              enjoy organising complex ideas into structured proposals and
              communicating them effectively with clients and stakeholders.
            </p>
          </Block>

          <Block className="about-two-col">
            <div>
              <h3>EDUCATION</h3>
              <ul className="about-timeline">
                {education.map((e, i) => (
                  <li key={i}>
                    <span className="period">{e.period}</span>
                    <p className="t">{e.title}</p>
                    <p className="n">{e.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>EXPERIENCE</h3>
              <ul className="about-timeline">
                {experience.map((e, i) => (
                  <li key={i}>
                    <span className="period">{e.period}</span>
                    <p className="t">{e.title}</p>
                    <p className="n">{e.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Block>

          <Block>
            <h3>SKILLS</h3>
            <div className="about-skills">
              {skills.map((s, i) => (
                <div key={i} className="skill-group">
                  <span className="g">{s.group}</span>
                  <ul>
                    {s.items.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block>
            <h3>AWARDS</h3>
            <ul className="about-awards">
              <li>
                <span className="period">待補</span>
                <p className="t">待補：獎項 / 競賽 / 發表名稱</p>
              </li>
              <li>
                <span className="period">待補</span>
                <p className="t">待補：獎項 / 競賽 / 發表名稱</p>
              </li>
            </ul>
          </Block>

          <Block>
            <h3>CURRICULUM VITAE</h3>
            <a className="about-cv" href="/cv.pdf" target="_blank" rel="noopener">
              <img src="/img/cv/cv-1.png" alt="Curriculum Vitae — Sheng-Han (Kenny) Hsieh" />
            </a>
            <a className="about-cv-btn ghost" href="/cv.pdf" download>
              DOWNLOAD PDF ↓
            </a>
          </Block>
        </div>
      </div>
    </section>
  );
}
