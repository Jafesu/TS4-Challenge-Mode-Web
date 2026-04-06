import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import {
  creatorBenefits,
  creatorCapabilities,
  creatorWorkflow,
  versionGuidance,
} from "@/lib/site-data";

export const metadata = {
  title: "For Creators",
};

export default function CreatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Creators"
        title="Build your own challenge modules on top of Challenge Mode."
        description="Challenge Mode is not just a mod. It is a foundation for challenge creators who want deeper gameplay, reusable systems, and clean modular delivery."
        actions={[
          { href: "/docs", label: "Read Developer Docs" },
          { href: "/modules", label: "Browse Existing Modules", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Why Build On Challenge Mode"
            title="Use the framework instead of rebuilding challenge infrastructure."
            description="Creators can focus on challenge design, progression, and systems because the framework handles the shared architecture."
          />

          <div className="card-grid three-up">
            {creatorBenefits.map((benefit) => (
              <article key={benefit} className="surface compact-card">
                <h3>{benefit}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner two-column">
          <div className="surface list-card">
            <p className="eyebrow">What Modules Can Define</p>
            <h3>Challenge modules can bring their own systems while still plugging into the shared runtime.</h3>
            <ul className="feature-list">
              {creatorCapabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="surface list-card">
            <p className="eyebrow">Getting Started</p>
            <h3>Start with documentation, then move into registration, systems, and packaging.</h3>
            <ol className="step-list">
              {creatorWorkflow.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="surface list-card">
            <p className="eyebrow">Versioning And Compatibility</p>
            <h3>Keep framework releases, module releases, and compatibility guidance explicit.</h3>
            <ul className="feature-list">
              {versionGuidance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
