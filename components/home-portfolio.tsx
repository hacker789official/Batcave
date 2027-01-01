import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { PublishedProject } from "@/lib/cms";
import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function HomePortfolio({ projects }: { projects: PublishedProject[] }) {
  const featured = projects.find((project) => project.slug === "alfred") ?? projects[0];
  const featuredImage = featured?.data.image ?? "/images/batcave-emblem.webp";

  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className={`container hero${featured?.slug === "alfred" ? " hero--alfred" : ""}`} aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Independent software / Batcave</p>
            <h1 id="hero-title">Meet Alfred.<br /><span>Your music, your way.</span></h1>
            <p>
              A cross-platform music player built around the things that make listening yours: synced lyrics, offline playback, playlists, and a library that stays yours.
            </p>
            <div className="hero-actions">
              {featured?.data.website && (
                <a className="button button--gold" href={featured.data.website} target="_blank" rel="noopener noreferrer">
                  {featured.data.callToAction} <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              )}
              {featured && (
                <Link className="button button--quiet" href={`/projects/${featured.slug}/`}>
                  Explore Alfred <ArrowRight aria-hidden="true" size={16} />
                </Link>
              )}
              <Link className="button button--quiet" href="/projects/nightfall/">
                Meet Nightfall <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <p><small>Unofficial YouTube Music client. Not affiliated with Google or YouTube.</small></p>
            {featured?.data.features.length ? (
              <nav className="hero-feature-links" aria-label="Explore Alfred features">
                {featured.data.features.slice(0, 3).map((feature) => (
                  <Link href={`/projects/${featured.slug}/#alfred-features-title`} key={feature.title}>
                    <span className="signal-dot" aria-hidden="true" />{feature.title}
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>
          {featured && (
            <div className="hero-visual">
              <div className="hero-visual__label mono">
                <span><span className="signal-dot" />Now playing / Featured project</span>
                <span>BC / 01</span>
              </div>
              <Link className="hero-image" href={`/projects/${featured.slug}/`} aria-label={`Explore ${featured.title}: ${featured.data.description}`}>
                <img src={featuredImage} alt={`${featured.title} desktop music player showing mood shortcuts, a listening library, and song collections.`} />
                <span className="hero-image__caption">
                  <span>
                    <span className="mono">{featured.data.category}</span>
                    <strong>{featured.title}</strong>
                  </span>
                  <span className="hero-image__arrow"><ArrowUpRight aria-hidden="true" size={20} /></span>
                </span>
              </Link>
              <div className="hero-visual__foot">
                <span>{featured.data.platform}</span>
                {featured.data.repository && (
                  <a href={featured.data.repository} target="_blank" rel="noopener noreferrer">Open source ↗</a>
                )}
              </div>
            </div>
          )}
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Selected work / Project files</p>
                <h2 id="projects-title">Useful by design.<br />Personal by nature.</h2>
              </div>
              <p>
                Each project starts with a clear purpose, then grows through careful product decisions and real use. Open a case study for the idea, the details, and a direct way to try it.
              </p>
            </div>
            {projects.length > 0 ? (
              <div className="project-grid">
                {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
              </div>
            ) : (
              <p>Project notes are being prepared.</p>
            )}
          </div>
        </section>

        <section className="section" id="approach" aria-labelledby="approach-title">
          <div className="container studio-section">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 id="approach-title">Small team thinking. Full product care.</h2>
            </div>
            <div className="studio-section__copy">
              <p>
                Batcave is built around the whole experience—not just the first screen. We bring product direction, interface design, engineering, and ongoing refinement together so each release feels coherent and useful.
              </p>
              <p>
                The work stays independent and open to iteration: ship a clear idea, learn from the way it is used, and make the next version more considered.
              </p>
              <div className="studio-principles">
                <article className="studio-principle">
                  <span className="mono">01 / Purpose</span>
                  <strong>Start with the friction.</strong>
                  <p>Build around a need people can recognize.</p>
                </article>
                <article className="studio-principle">
                  <span className="mono">02 / Craft</span>
                  <strong>Make the details count.</strong>
                  <p>Keep the interface clear, calm, and accessible.</p>
                </article>
                <article className="studio-principle">
                  <span className="mono">03 / Iteration</span>
                  <strong>Leave room to improve.</strong>
                  <p>Make products that can grow with their people.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="container section" id="about" aria-labelledby="about-title">
          <div className="founder-band">
            <div>
              <p className="eyebrow">The person behind the projects</p>
              <strong id="about-title">Arnav Rana · Founder, Batcave</strong>
              <p>Independent software, built with intention.</p>
            </div>
            <div className="hero-actions">
              <a className="button" href="https://arnavrana.netlify.app" target="_blank" rel="noopener noreferrer">
                Founder website <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a className="button button--cyan" href="https://github.com/hacker789official" target="_blank" rel="noopener noreferrer">
                Follow the work <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
