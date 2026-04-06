import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import {
  apocalypseAdds,
  apocalypseFaq,
  apocalypseFocus,
  apocalypseModule,
  apocalypseRequirements,
  apocalypseStory,
  apocalypseStructure,
  installSteps,
} from "@/lib/site-data";

type ModulePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return [{ slug: "apocalypse-challenge" }];
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug !== apocalypseModule.slug) {
    return {
      title: "Module Not Found",
    };
  }

  return {
    title: apocalypseModule.name,
    description: apocalypseModule.description,
  };
}

export default async function ModuleDetailPage({ params }: ModulePageProps) {
  const { slug } = await params;

  if (slug !== apocalypseModule.slug) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Flagship Module"
        title="Apocalypse Challenge"
        description="The Apocalypse Challenge transforms a classic Sims challenge into a fully automated survival experience. Set in the lost city of Glassbolt, players rebuild society through career progression while surviving radiation hazards and environmental pressure."
        actions={[
          { href: "/install", label: "Install Steps" },
          { href: "/download", label: "Open Download Center", variant: "secondary" },
        ]}
        aside={
          <div className="surface module-hero-card apocalypse-panel">
            <Image
              src="/brand/apocalypse_logo.png"
              alt="Apocalypse Challenge"
              width={220}
              height={220}
              className="hero-module-logo"
            />
            <div className="meta-pills">
              <span className="meta-pill">In Development</span>
              <span className="meta-pill">Official</span>
              <span className="meta-pill">Survival</span>
            </div>
            <p className="card-copy">
              Requires the Challenge Mode Core 1.x release line.
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="What This Module Adds"
            title="Glassbolt becomes a structured survival challenge instead of a document-driven ruleset."
            description="Apocalypse Challenge uses Challenge Mode systems to enforce rules, track progress, expose challenge UI, and drive environmental pressure through a dedicated module."
          />

          <div className="card-grid four-up">
            {apocalypseAdds.map((item) => (
              <article key={item} className="surface compact-card">
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Module Preview"
            title="The module combines hazards, recovery systems, and unlock-driven progression."
            description="Instead of paper rules, the challenge reads like a system dashboard with active restrictions, contamination pressure, and restoration milestones."
          />

          <div className="card-grid three-up">
            <article className="surface preview-card apocalypse-panel">
              <p className="eyebrow">Hazard Layer</p>
              <h3>Radiation And Contamination</h3>
              <p className="card-copy">
                Radiation exposure, contamination tracking, and storm pressure keep the city
                unstable until restoration systems come online.
              </p>
            </article>
            <article className="surface preview-card">
              <p className="eyebrow">Progression Layer</p>
              <h3>Career-Based Restoration</h3>
              <p className="card-copy">
                Every unlock removes restrictions and restores another part of civilization.
              </p>
            </article>
            <article className="surface preview-card">
              <p className="eyebrow">UI Layer</p>
              <h3>Challenge Dashboard</h3>
              <p className="card-copy">
                Restrictions, hazards, and unlock states are presented directly in the challenge
                interface.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner two-column">
          <div className="surface story-card">
            <SectionHeading
              eyebrow="The Glassbolt Incident"
              title="A survival challenge built around a citywide collapse."
              description="The official story blamed a catastrophic failure on a simultaneous citywide toilet flush. The real story traces back to an experimental reactor, a lost city, and a survivor chosen to rebuild."
            />
            <div className="story-list">
              {apocalypseStory.map((entry) => (
                <p key={entry}>{entry}</p>
              ))}
            </div>
          </div>

          <div className="surface list-card">
            <p className="eyebrow">Challenge Structure</p>
            <h3>Rebuild civilization one unlock at a time.</h3>
            <ul className="feature-list">
              {apocalypseStructure.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner two-column">
          <div className="surface list-card">
            <p className="eyebrow">Requirements</p>
            <h3>Install the framework first, then install the module alongside it.</h3>
            <ul className="feature-list">
              {apocalypseRequirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="card-actions">
              <Link href="/install" className="button">
                Full Install Guide
              </Link>
              <Link href="/download" className="button secondary">
                Download Center
              </Link>
            </div>
          </div>

          <div className="surface list-card">
            <p className="eyebrow">Install Flow</p>
            <h3>Module setup follows the same framework-first pattern used across the site.</h3>
            <ol className="step-list">
              {installSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.description}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner two-column">
          <div className="surface list-card">
            <p className="eyebrow">Current Focus</p>
            <h3>The module roadmap is centered on survival pressure, system clarity, and restore-state feedback.</h3>
            <ul className="feature-list">
              {apocalypseFocus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="surface faq-panel">
            <p className="eyebrow">FAQ</p>
            <h3>Common Apocalypse Challenge questions.</h3>
            <div className="faq-grid">
              {apocalypseFaq.map((item) => (
                <details key={item.question} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
