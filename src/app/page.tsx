import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { getBlogPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default async function HomePage() {
  const posts = (await getBlogPosts()).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Personal site, project hub, and private family corner</p>
          <h1>{site.name}</h1>
          <p>
            A home for writing, ML experiments, Go applications, and small web projects that deserve a stable,
            inexpensive place to live.
          </p>
          <div className="action-row">
            <Link className="button primary" href="/projects">
              View projects
            </Link>
            <Link className="button secondary" href="/blog">
              Read blog
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="terminal-window">
            <span />
            <span />
            <span />
            <pre>{`$ docker compose up
homepage    ready
faangmula   routed
family      protected`}</pre>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2>Apps moving onto one simple platform</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Writing</p>
          <h2>Notes from the workbench</h2>
        </div>
        <div className="post-list">
          {posts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug}>
              <time>{post.date}</time>
              <strong>{post.title}</strong>
              <span>{post.summary}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
