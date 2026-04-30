import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <section className="page-shell">
      <p className="eyebrow">Projects</p>
      <h1>Hosted applications and experiments</h1>
      <p className="lead">
        Public work stays discoverable. Family-only work stays behind authentication and never serves private media as
        static assets.
      </p>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.slug} />
        ))}
      </div>
    </section>
  );
}
