import { notFound } from "next/navigation";
import { Logo, SideNav } from "@/components/Chrome";
import BookFlip from "@/components/BookFlip";
import WorkBack from "@/components/WorkBack";
import { getProject, projects } from "@/lib/portfolio";

export function generateStaticParams() {
  return projects.flatMap((p) =>
    p.heroItems.flatMap((h) => [
      { slug: p.slug, project: h.slug },
      ...(h.subItems ?? [])
        .filter((s) => s.slug)
        .map((s) => ({ slug: p.slug, project: s.slug as string })),
    ])
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string; project: string }>;
}) {
  const { slug, project } = await params;
  const parent = getProject(slug);
  const item = parent?.heroItems.find((h) => h.slug === project);
  const sub = parent?.heroItems
    .flatMap((h) => h.subItems ?? [])
    .find((s) => s.slug === project);
  if (!parent || (!item && !sub)) notFound();

  const label = item?.label ?? "";
  const title = item?.name || sub!.title;
  const category = item?.category ?? "";
  const date = item?.date ?? "";
  const book = item?.book ?? sub?.book;
  const video = item?.video;

  return (
    <main className="work-page">
      <Logo />
      <SideNav variant="top" />

      <WorkBack slug={slug} category={parent.category} />

      <div className="inner">
        {book ? (
          <section className="book-hero">
            <h1 className="book-title">{title}</h1>
            <BookFlip folder={book.folder} pages={book.pages} />
          </section>
        ) : video ? (
          <section className="video-hero">
            <h1 className="book-title">{title}</h1>
            <video
              className="proj-video"
              src={video}
              poster={item?.img}
              controls
              playsInline
              preload="metadata"
            />
          </section>
        ) : (
          <section className="proj-hero">
            {label && <span className="proj-label">{label}</span>}
            <h1 className="proj-title">{title}</h1>
            {(category || date) && (
              <div className="proj-meta">
                {category && (
                  <p>
                    <span>CATEGORY:</span> {category}
                  </p>
                )}
                {date && (
                  <p>
                    <span>DATE:</span> {date}
                  </p>
                )}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
