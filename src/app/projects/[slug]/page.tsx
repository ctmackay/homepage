import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="page-shell">
      <p className="eyebrow">{project.visibility === "family" ? "Protected project" : project.status}</p>
      <h1>{project.title}</h1>
      <p className="lead">{project.description}</p>
      <div className="chip-row spacious">
        {project.stack.map((item) => (
          <span className="chip" key={item}>
            {item}
          </span>
        ))}
      </div>
      <div className="action-row">
        {project.href ? (
          <Link className="button primary" href={project.href}>
            Open project
          </Link>
        ) : null}
        <Link className="button secondary" href="/projects">
          Back to projects
        </Link>
      </div>
    </section>
  );
}
