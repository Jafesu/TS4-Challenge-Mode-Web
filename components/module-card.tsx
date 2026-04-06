import Image from "next/image";
import Link from "next/link";

import type { ModuleEntry } from "@/lib/site-data";

type ModuleCardProps = {
  module: ModuleEntry;
};

export function ModuleCard({ module }: ModuleCardProps) {
  return (
    <article className="module-card surface" data-accent={module.accent}>
      <div className="module-card-top">
        <div>
          {module.badge ? <p className="eyebrow">{module.badge}</p> : null}
          <h3>{module.name}</h3>
          <p className="card-copy">{module.tagline}</p>
        </div>
        {module.logoPath ? (
          <Image
            src={module.logoPath}
            alt={module.name}
            width={120}
            height={120}
            className="module-logo"
          />
        ) : null}
      </div>

      <div className="meta-pills">
        <span className="meta-pill">{module.releaseState}</span>
        <span className="meta-pill">{module.source}</span>
        <span className="meta-pill">{module.gameplayType}</span>
      </div>

      <p className="card-copy">{module.description}</p>

      <div className="module-meta">
        <p>
          <span className="meta-label">Compatibility</span>
          <span>{module.compatibility}</span>
        </p>
      </div>

      {module.features.length ? (
        <ul className="feature-list">
          {module.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      ) : null}

      <div className="card-actions">
        <Link href={module.detailsHref} className="button">
          {module.primaryActionLabel}
        </Link>
        <Link href={module.secondaryActionHref} className="button secondary">
          {module.secondaryActionLabel}
        </Link>
      </div>
    </article>
  );
}
