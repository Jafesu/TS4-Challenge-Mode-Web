import Image from "next/image";
import Link from "next/link";

import { HomeHeroVisual } from "@/components/home-hero-visual";
import { ModuleCard } from "@/components/module-card";
import { SectionHeading } from "@/components/section-heading";
import {
  apocalypseModule,
  frameworkPillars,
  homeAudienceColumns,
  howItWorksSteps,
  modules,
  whyChallengeModeExists,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <section className="section home-hero-section">
        <div className="section-inner hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Framework • Modules • Creator Toolkit</p>
            <Image
              src="/brand/full_logo.png"
              alt="Challenge Mode"
              width={452}
              height={210}
              priority
              className="hero-brand"
            />
            <h1>A modular challenge framework for The Sims 4</h1>
            <p className="section-copy hero-copy-text">
              Install the core framework once, then expand your game with challenge modules that
              add rules, progression systems, hazards, UI, and entirely new ways to play Sims
              challenges.
            </p>
            <div className="hero-actions">
              <Link href="/download" className="button">
                Download Core Framework
              </Link>
              <Link href="/modules" className="button secondary">
                Browse Challenge Modules
              </Link>
            </div>
            <p className="support-copy">
              Built for players who want deeper challenge gameplay and creators who want a
              foundation to build on.
            </p>
          </div>

          <HomeHeroVisual />
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Bring Sims Challenges Into The Game"
            title="Most Sims challenges live outside the game. Challenge Mode brings them into gameplay."
            description="Challenge Mode is a framework mod that enables structured challenge gameplay through separate installable modules. The core framework provides shared systems, while challenge modules add their own rules, UI, progression, world events, and mechanics."
          />

          <div className="card-grid three-up">
            {frameworkPillars.map((pillar) => (
              <article key={pillar.title} className="surface feature-card">
                <h3>{pillar.title}</h3>
                <p className="card-copy">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner two-column">
          <div className="surface narrative-card">
            <SectionHeading
              eyebrow="Why Challenge Mode Exists"
              title="Structured challenge gameplay beats house rules and spreadsheets."
              description="Challenge Mode turns challenge gameplay into a system-driven experience instead of a self-policed one."
            />
          </div>

          <div className="surface list-card">
            <ul className="feature-list large">
              {whyChallengeModeExists.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Featured Challenge Module"
            title="Apocalypse Challenge leads the ecosystem as the flagship module."
            description="Rebuild civilization in the ruined city of Glassbolt. Survive radiation exposure, restore lost infrastructure through career progression, and fight to bring society back from collapse."
          />

          <div className="featured-module">
            <ModuleCard module={apocalypseModule} />
            <div className="surface pipeline-card">
              <p className="eyebrow">Official Module Pipeline</p>
              <h3>Challenge Mode is designed to grow beyond a single challenge pack.</h3>
              <div className="pipeline-list">
                {modules.slice(1).map((module) => (
                  <div key={module.slug} className="pipeline-item">
                    <strong>{module.name}</strong>
                    <span>{module.releaseState}</span>
                  </div>
                ))}
              </div>
              <div className="card-actions">
                <Link href="/modules" className="button">
                  View Registry
                </Link>
                <Link href="/roadmap" className="button secondary">
                  View Roadmap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Simple Modular Design"
            title="Install the core. Add the module. Activate the challenge."
            description="Challenge Mode is built to be straightforward for players and extensible for creators."
          />

          <div className="card-grid three-up">
            {howItWorksSteps.map((step, index) => (
              <article key={step.title} className="surface step-card">
                <p className="step-index">Step {index + 1}</p>
                <h3>{step.title}</h3>
                <p className="card-copy">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Built For Players And Creators"
            title="Challenge Mode sells the framework, the module ecosystem, and the creator toolkit at the same time."
            description="Players get native-feeling challenge gameplay. Creators get reusable systems, architecture, and a cleaner way to ship new challenge content."
          />

          <div className="card-grid two-up">
            {homeAudienceColumns.map((column) => (
              <article key={column.title} className="surface audience-card">
                <h3>{column.title}</h3>
                <p className="card-copy">{column.intro}</p>
                <ul className="feature-list">
                  {column.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="surface cta-panel">
            <div>
              <p className="eyebrow">Start Your First Challenge</p>
              <h2>Install Challenge Mode Core and begin transforming challenge gameplay.</h2>
              <p className="card-copy">
                Download the framework, choose a challenge module, and move challenge rules into
                the game itself.
              </p>
            </div>
            <div className="hero-actions">
              <Link href="/download" className="button">
                Download Core
              </Link>
              <Link href="/modules" className="button secondary">
                Browse Modules
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
