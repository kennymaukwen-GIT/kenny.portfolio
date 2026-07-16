import { notFound } from "next/navigation";
import { Logo, SideNav } from "@/components/Chrome";
import BackToProjects from "@/components/BackToProjects";
import HeroProjects from "@/components/HeroProjects";
import { getProject, projects, related } from "@/lib/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="work-page">
      <Logo />
      <SideNav variant="top" />

      <div className="inner">
        <BackToProjects />

        {(() => {
          const isCats = project.heroVariant === "categories";
          const facts = (
            <div className={`facts${isCats ? " facts-top" : ""}`}>
              <h2>
                {project.category}
                {!isCats && (
                  <>
                    <br />
                    {project.num}
                  </>
                )}
              </h2>
              <p className="desc">{project.intro}</p>
              <div className="meta">
                <p>
                  <span>STUDENT:</span> {project.architect}
                </p>
                <p>
                  <span>CATEGORY:</span> {project.title}
                </p>
                <p>
                  <span>DATE:</span> {project.date}
                </p>
                <p>
                  <span>TAGS:</span> {project.tags}
                </p>
              </div>
            </div>
          );
          const hero = (
            <HeroProjects
              slug={slug}
              items={project.heroItems}
              variant={project.heroVariant}
            />
          );
          return (
            <section className={`inner-hero${isCats ? " inner-hero-wide" : ""}`}>
              {isCats ? (
                <>
                  {facts}
                  {hero}
                </>
              ) : (
                <>
                  {hero}
                  {facts}
                </>
              )}
            </section>
          );
        })()}

        <section className="related">
          <h3>RELATED PROJECTS</h3>
          <div className="related-grid">
            {related.map((r, i) => (
              <div className="card" key={i}>
                <div className="card-img">
                  <img src={r.img} alt={r.title} />
                  <span className="card-label">{r.title}</span>
                </div>
                <div className="c">{r.cat}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
