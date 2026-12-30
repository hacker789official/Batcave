type Screenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export function ScreenshotGallery({ screenshots }: { screenshots: Screenshot[] }) {
  if (screenshots.length === 0) return null;

  return (
    <section className="screenshot-gallery" aria-labelledby="screenshots-title">
      <p className="eyebrow">Product views</p>
      <h2 id="screenshots-title" className="section-title">Screenshots</h2>
      <div className="screenshot-grid">
        {screenshots.map((screenshot) => (
          <figure key={screenshot.src}>
            <a href={screenshot.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${screenshot.alt}`}>
              <img src={screenshot.src} alt={screenshot.alt} loading="lazy" />
            </a>
            {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
