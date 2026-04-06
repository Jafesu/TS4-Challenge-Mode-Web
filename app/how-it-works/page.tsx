import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { howItWorksSteps, sharedSystems } from "@/lib/site-data";

export const metadata = {
  title: "How It Works",
};

const architectureCards = [
  {
    title: "Core Framework",
    description:
      "Challenge Mode Core is the shared runtime that provides systems used by all modules.",
  },
  {
    title: "Modules",
    description:
      "Modules are separate .ts4script packages that register themselves with the framework and add challenge-specific content.",
  },
  {
    title: "Detection And Loading",
    description:
      "At startup, the core framework detects installed modules, initializes compatible ones, and exposes their systems in-game.",
  },
] as const;

const startupFlow = [
  "Game startup",
  "Core runtime boots",
  "Modules register",
  "Compatibility is checked",
  "Challenge systems become available",
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Framework Architecture"
        title="How Challenge Mode works for players and creators."
        description="Challenge Mode Core provides the shared runtime while modules register their own content, rules, UI, and progression systems. The result is a structure that is readable to players and interesting to creators without turning into full technical documentation."
        actions={[
          { href: "/install", label: "Install Challenge Mode" },
          { href: "/docs", label: "Open Docs", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Simple Modular Design"
            title="The platform is split between a shared runtime and installable challenge packs."
            description="The framework stays stable while content modules define their own challenge logic."
          />

          <div className="card-grid three-up">
            {architectureCards.map((card) => (
              <article key={card.title} className="surface feature-card">
                <h3>{card.title}</h3>
                <p className="card-copy">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Startup Flow"
            title="Framework boot and module loading happen in a clear sequence."
            description="Players only need to know that compatible modules are detected and surfaced automatically. Creators can build against the sequence below."
          />

          <div className="surface flow-strip">
            {startupFlow.map((item, index) => (
              <div key={item} className="flow-item">
                <span>{index + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner two-column">
          <div className="surface list-card">
            <p className="eyebrow">Shared Systems</p>
            <h3>The core runtime gives modules reusable systems instead of forcing each challenge to rebuild them.</h3>
            <ul className="feature-list">
              {sharedSystems.map((system) => (
                <li key={system}>{system}</li>
              ))}
            </ul>
          </div>

          <div className="surface list-card">
            <p className="eyebrow">Challenge Activation</p>
            <h3>Install once, expand over time.</h3>
            <ol className="step-list">
              {howItWorksSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.description}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
