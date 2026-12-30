import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { Content } from "v0-cms/react";
import type { PublishedProject } from "@/lib/cms";
import { FeatureExplorer } from "@/components/feature-explorer";
import { ScreenshotGallery } from "@/components/screenshot-gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function ProjectCaseStudy({ project }: { project: PublishedProject }) {
  const tone = project.data.color === "gold" ? "gold" : "cyan";
  const mainScreenshot = project.data.gallery[0];
  const additionalScreenshots = project.data.gallery.slice(1);
  const cover = project.data.image ?? "/images/batcave-emblem.webp";

  return (
    <>
      <SiteHeader />
      <main className="container case-page">
        <Link className="case-back" href="/#projects">
          <ArrowLeft aria-hidden="true" size={16} /> All projects
        </Link>
        <header className="case-header">
          <div>
            <p className={`eyebrow accent-${tone}`}>{project.data.category} / Project file</p>
            <h1>{project.title}</h1>
            <p className="case-header__description">{project.data.description}</p>
            <div className="case-actions">
              {project.data.website && (
                <a className={`button button--${tone}`} href={project.data.website} target="_blank" rel="noopener noreferrer">
                  {project.data.callToAction} <ExternalLink aria-hidden="true" size={16} />
                </a>
              )}
              {project.data.repository && (
                <a className="button" href={project.data.repository} target="_blank" rel="noopener noreferrer">
                  View the source <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              )}
            </div>
          </div>
          <dl className="case-meta">
            <div><dt className="mono">Format</dt><dd>{project.data.category}</dd></div>
            <div><dt className="mono">Platforms</dt><dd>{project.data.platform}</dd></div>
            <div><dt className="mono">Studio role</dt><dd>{project.data.role}</dd></div>
          </dl>
        </header>

        <figure className="case-cover">
          <img src={cover} alt={mainScreenshot?.alt ?? `Screenshot of ${project.title}`} />
          {mainScreenshot?.caption && <figcaption>{mainScreenshot.caption}</figcaption>}
        </figure>

        <div className="case-overview">
          <section aria-labelledby="project-story-title">
            <p className="eyebrow">The thinking</p>
            <h2 id="project-story-title" className="sr-only">Project story</h2>
            <Content markdown={project.body} className="prose" />
          </section>
          <aside className="case-facts" aria-label={`${project.title} project details`}>
            <h2>Project notes</h2>
            <div className="case-facts__group">
              <span className="case-facts__label mono">Built for</span>
              <span className="case-facts__value">{project.data.platform}</span>
            </div>
            <div className="case-facts__group">
              <span className="case-facts__label mono">Studio role</span>
              <span className="case-facts__value">{project.data.role}</span>
            </div>
            <div className="case-facts__group">
              <span className="case-facts__label mono">Focus areas</span>
              <div className="case-facts__tags">
                {project.data.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </aside>
        </div>

        <FeatureExplorer
          projectName={project.title}
          features={project.data.features}
          fallbackUrl={project.data.website}
        />

        <ScreenshotGallery screenshots={additionalScreenshots} />

        {project.data.demos.length > 0 && (
          <section className="demo-section" aria-labelledby="demo-links-title">
            <p className="eyebrow">Go hands-on</p>
            <h2 id="demo-links-title" className="section-title">Try a feature for yourself.</h2>
            <div className="demo-grid">
              {project.data.demos.map((demo) => (
                <a
                  className="demo-link"
                  href={demo.actionUrl ?? project.data.website ?? "#"}
                  key={demo.title}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>
                    <strong>{demo.title}</strong>
                    <p>{demo.description}</p>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="case-end" aria-labelledby="case-end-title">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 id="case-end-title">Good products are better in motion.</h2>
            <p>Open the live project, or head back to the rest of the Batcave work.</p>
          </div>
          <div className="case-end__actions">
            {project.data.website && (
              <a className={`button button--${tone}`} href={project.data.website} target="_blank" rel="noopener noreferrer">
                {project.data.callToAction} <ExternalLink aria-hidden="true" size={16} />
              </a>
            )}
            <Link className="button" href="/#projects">More projects</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
