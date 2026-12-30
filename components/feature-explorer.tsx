"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export type ProjectFeature = {
  title: string;
  description: string;
  actionLabel?: string;
  actionUrl?: string;
};

export function FeatureExplorer({
  projectName,
  features,
  fallbackUrl,
}: {
  projectName: string;
  features: ProjectFeature[];
  fallbackUrl?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = features[activeIndex];
  const tabBase = projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % features.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + features.length) % features.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = features.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      document.getElementById(`${tabBase}-feature-tab-${nextIndex}`)?.focus();
    }
  };

  if (!activeFeature) return null;

  return (
    <section className="feature-section" aria-labelledby={`${tabBase}-features-title`}>
      <div className="feature-section__heading">
        <p className="eyebrow">Explore the product</p>
        <h2 id={`${tabBase}-features-title`}>Take a closer look.</h2>
        <p>Select a feature to see what it does, then open the live experience.</p>
      </div>
      <div className="feature-explorer">
        <div className="feature-explorer__tabs" role="tablist" aria-label={`Explore ${projectName} features`}>
          {features.map((feature, index) => (
            <button
              aria-controls={`${tabBase}-feature-panel`}
              aria-selected={index === activeIndex}
              className="feature-explorer__tab"
              id={`${tabBase}-feature-tab-${index}`}
              key={feature.title}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              role="tab"
              tabIndex={index === activeIndex ? 0 : -1}
              type="button"
            >
              <span className="feature-explorer__tab-index mono">0{index + 1}</span>
              <span>{feature.title}</span>
            </button>
          ))}
        </div>
        <div
          aria-labelledby={`${tabBase}-feature-tab-${activeIndex}`}
          className="feature-explorer__panel"
          id={`${tabBase}-feature-panel`}
          role="tabpanel"
          tabIndex={0}
        >
          <h3>{activeFeature.title}</h3>
          <p>{activeFeature.description}</p>
          <a
            className="feature-explorer__action"
            href={activeFeature.actionUrl ?? fallbackUrl ?? "#projects"}
            rel={activeFeature.actionUrl || fallbackUrl ? "noopener noreferrer" : undefined}
            target={activeFeature.actionUrl || fallbackUrl ? "_blank" : undefined}
          >
            {activeFeature.actionLabel ?? "Try this feature"}
            {activeFeature.actionUrl || fallbackUrl ? (
              <ExternalLink aria-hidden="true" size={15} />
            ) : (
              <ArrowUpRight aria-hidden="true" size={15} />
            )}
          </a>
        </div>
      </div>
    </section>
  );
}
