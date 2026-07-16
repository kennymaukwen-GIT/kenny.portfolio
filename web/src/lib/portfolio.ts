export type LearningPoint = { head: string; body: string };
export type Learning = { lead: string; points: LearningPoint[] };
export type Book = { folder: string; pages: number };
export type SubItem = {
  title: string;
  slug?: string;
  book?: Book;
  solid?: boolean;
  img?: string;
};

export type HeroItem = {
  slug: string;
  img: string;
  label: string;
  name: string;
  category: string;
  date: string;
  learning?: Learning;
  subItems?: SubItem[];
  book?: Book;
  video?: string;
  comingSoon?: boolean;
};

export type Project = {
  slug: string;
  num: string;
  topLabel: string;
  category: string;
  title: string;
  cover: string;
  architect: string;
  date: string;
  tags: string;
  intro: string;
  hoverLabel: string;
  heroVariant?: "projects" | "categories" | "comingsoon";
  heroItems: HeroItem[];
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "architecture",
    num: "Y1",
    topLabel: "ARCHITECTURE",
    category: "ARCHITECTURE",
    title: "Architecture",
    cover: "/img/col1.png",
    architect: "Kenny",
    date: "2024 - 2025",
    tags: "Architecture, Studio Work",
    intro:
      "Selected architecture studio projects exploring form, structure and material across multiple briefs.",
    hoverLabel: "YEAR 1 PROJECTS",
    heroItems: [
      {
        slug: "bookshelf-house",
        img: "/img/y1-proj1.png",
        label: "PROJECT 1",
        name: "BOOKSHELF HOUSE",
        category: "Resident",
        date: "20.12.2024",
        book: { folder: "bookshelf-house", pages: 12 },
        learning: {
          lead: "As my first design project, Bookshelf House was where I built my foundations — moving from drawing for art's sake to designing for the people who live in a space. Here I learned to:",
          points: [
            {
              head: "Draft professionally",
              body: "my first proper introduction to architectural drawing and documentation.",
            },
            {
              head: "Understand structure",
              body: "how beam-and-column systems and load-bearing walls carry and transfer loads.",
            },
            {
              head: "Work with materials",
              body: "choosing and applying materials with intent.",
            },
            {
              head: "Design to human scale",
              body: "corridor widths, room and furniture proportions, and the dimensional standards of a home.",
            },
            {
              head: "Think about experience",
              body: "shifting from pure form-making to how people actually use a space, and using design to create a specific atmosphere.",
            },
          ],
        },
      },
      {
        slug: "stacking-house",
        img: "/img/y1-proj2.png",
        label: "PROJECT 2",
        name: "STACKING HOUSE",
        category: "Hotel",
        date: "20.6.2025",
        book: { folder: "stacking-house", pages: 16 },
        learning: {
          lead: "Stepping up to a large public building, Stacking House taught me to think beyond the building itself — about its users and its place in the city. Here I learned to:",
          points: [
            {
              head: "Separate public and private",
              body: "defining clear zones within a large, mixed-use building.",
            },
            {
              head: "Respond to context",
              body: "shaping the ground floor around the surrounding streets and existing site, including a safe exit for the kindergarten behind it and the drop-off interactions of parents and children.",
            },
            {
              head: "Design at city scale",
              body: "recognising a building's impact on the city and how to shape space accordingly.",
            },
            {
              head: "Plan in detail",
              body: "developing the dimensional planning and design of hotel guest rooms.",
            },
          ],
        },
      },
    ],
    gallery: ["/img/inner-hero1.png", "/img/inner-hero2.png", "/img/inner-hero3.png"],
  },
  {
    slug: "urban-design",
    num: "Y2",
    topLabel: "URBAN DESIGN",
    category: "URBAN DESIGN",
    title: "Urban Design",
    cover: "/img/col2.png",
    architect: "Kenny",
    date: "2024 - 2025",
    tags: "Urban Design, Masterplanning",
    intro:
      "Urban design coursework focused on community areas, public space and site development strategy.",
    hoverLabel: "YEAR 2 PROJECTS",
    heroItems: [
      {
        slug: "urban-project-1",
        img: "/img/y2-proj1.png",
        label: "PROJECT 1",
        name: "ZHONGLI ANALYSIS",
        category: "Urban Design",
        date: "2024",
        book: { folder: "urban-project-1", pages: 16 },
      },
      {
        slug: "urban-project-2",
        img: "/img/y2-proj2.jpg",
        label: "PROJECT 2",
        name: "RENHAI TEMPLE REGENERATION",
        category: "Urban Design",
        date: "2024",
        book: { folder: "urban-project-2", pages: 25 },
      },
    ],
    gallery: ["/img/inner-hero2.png", "/img/inner-hero1.png", "/img/inner-hero3.png"],
  },
  {
    slug: "side-development",
    num: "Y3",
    topLabel: "URBAN DESIGN",
    category: "URBAN DESIGN",
    title: "Urban Design",
    cover: "/img/col3.png",
    architect: "Kenny",
    date: "2025 - 2026",
    tags: "Urban Design, Year 3",
    intro:
      "Third-year urban design coursework — coming soon.",
    hoverLabel: "YEAR 3 PROJECTS",
    heroItems: [
      {
        slug: "side-project-1",
        img: "/img/y3-proj1.jpg",
        label: "PROJECT 1",
        name: "PROJECT NAME",
        category: "Urban Design",
        date: "",
        video: "/video/y3-p1.mp4",
      },
      {
        slug: "side-project-2",
        img: "",
        label: "",
        name: "",
        category: "",
        date: "",
        subItems: [
          {
            title: "SITE ANALYSIS AND MASTER PLANNING",
            slug: "site-analysis-master-planning",
            book: { folder: "y3-site-analysis", pages: 25 },
            img: "/img/y3-proj2.png",
          },
          { title: "DETAILED PLANNING", slug: "detailed-planning", solid: true },
        ],
      },
    ],
    gallery: ["/img/inner-hero3.png", "/img/inner-hero2.png", "/img/inner-hero1.png"],
  },
  {
    slug: "corporate",
    num: "ALL",
    topLabel: "BEYOND THE STUDIO",
    category: "BEYOND THE STUDIO",
    title: "Beyond the Studio",
    cover: "/img/col4.png",
    architect: "Kenny",
    date: "2024 - 2025",
    tags: "Professional, Internship",
    intro:
      "Work beyond core studio coursework — experimental and conceptual architecture, 3D and product design, and professional internship and collaboration projects.",
    hoverLabel: "BEYOND THE STUDIO",
    heroVariant: "categories",
    heroItems: [
      {
        slug: "conceptual-architecture",
        img: "/img/y1-proj1.png",
        label: "01",
        name: "CONCEPTUAL ARCHITECTURE DESIGN",
        category: "Conceptual models & studies",
        date: "",
        subItems: [
          { title: "BIOMIMICRY ARCHITECTURE", slug: "biomimicry-architecture" },
          { title: "TO BE CONTINUED" },
        ],
      },
      {
        slug: "product-3d-design",
        img: "/img/inner-hero3.png",
        label: "02",
        name: "PRODUCT & 3D DESIGN",
        category: "3D modelling & product design",
        date: "",
      },
      {
        slug: "internship-collaborations",
        img: "/img/inner-hero2.png",
        label: "03",
        name: "INTERNSHIP & COLLABORATIONS",
        category: "Professional & external projects",
        date: "",
      },
    ],
    gallery: ["/img/inner-hero1.png", "/img/inner-hero3.png", "/img/inner-hero2.png"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const related = [
  { img: "/img/rel1.png", title: "EXTREME BUILDING", cat: "Structure" },
  { img: "/img/rel2.png", title: "EXTREME BUILDING", cat: "Structure" },
  { img: "/img/rel3.png", title: "EXTREME BUILDING", cat: "Structure" },
  { img: "/img/rel4.png", title: "EXTREME BUILDING", cat: "Structure" },
];
