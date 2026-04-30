import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const href = project.href?.startsWith("/") ? project.href : `/projects/${project.slug}`;

  return (
    <Link className="project-card" href={href} style={{ "--accent": project.accent } as CSSProperties}>
      <span className="project-status">{project.visibility === "family" ? "Family only" : project.status}</span>
      <h3>{project.title}</h3>
      <p>{project.subtitle}</p>
      <div className="chip-row">
        {project.stack.slice(0, 3).map((item) => (
          <span className="chip" key={item}>
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
}
