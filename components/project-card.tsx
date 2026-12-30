import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PublishedProject } from "@/lib/cms";

export function ProjectCard({ project }: { project: PublishedProject }) {
  const tone = project.data.color === "gold" ? "gold" : "cyan";
  const projectHref = `/projects/${project.slug}/`;
  const image = project.data.image ?? "/images/batcave-emblem.webp";

  return (
    <article className={`project-card project-card--${tone}`}>
      <Link className="project-card__image" href={projectHref} aria-label={`Read the ${project.title} case study`}>
        <img src={image} alt={`Screenshot of ${project.title}`} loading="lazy" />
        <span className="project-card__image-label mono">
          {project.data.category}
        </span>
      </Link>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className={`project-card__tone mono`}>{project.data.platform}</span>
          <span>{project.data.role}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.data.description}</p>
        <ul className="project-card__tags" aria-label={`${project.title} tags`}>
          {project.data.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-card__actions">
          <Link href={projectHref}>
            Read the case study <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          {project.data.website && (
            <a href={project.data.website} target="_blank" rel="noopener noreferrer">
              Try the project <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
