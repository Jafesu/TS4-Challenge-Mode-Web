import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { commonMistakes, installRequirements, installSteps } from "@/lib/site-data";

export const metadata = {
  title: "Install",
};

export default function InstallPage() {
  return (
    <>
      <PageHero
        eyebrow="Installation Guide"
        title="Install Challenge Mode Core first, then place modules alongside it."
        description="The install flow is intentionally simple: download the core framework, extract it into the Mods folder, add one or more modules, enable Script Mods, and launch the game."
        actions={[
          { href: "/download", label: "Open Download Center" },
          { href: "/docs", label: "Read Docs", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Requirements"
            title="What you need before installing the framework."
            description="Challenge Mode is built around a core-plus-modules model, so start with the framework package every time."
          />

          <div className="card-grid four-up">
            {installRequirements.map((item) => (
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
            eyebrow="Step By Step"
            title="Framework and module setup in six steps."
            description="Use the Mods path below and keep the core framework beside the modules you install."
          />

          <div className="surface path-card">
            <p className="eyebrow">Mods Folder</p>
            <code>Documents/Electronic Arts/The Sims 4/Mods</code>
          </div>

          <div className="card-grid three-up">
            {installSteps.map((step, index) => (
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
        <div className="section-inner two-column">
          <div className="surface list-card">
            <p className="eyebrow">Core Vs Modules</p>
            <h3>The core framework provides shared systems. Modules provide the actual challenge content.</h3>
            <p className="card-copy">
              Install the core once. Add or remove modules based on the challenge experiences you
              want to run. Every module should be placed alongside the core in the Mods folder.
            </p>
          </div>

          <div className="surface list-card">
            <p className="eyebrow">Common Mistakes</p>
            <h3>Most install issues come from file placement, extraction, or mismatched compatibility.</h3>
            <ul className="feature-list">
              {commonMistakes.map((mistake) => (
                <li key={mistake}>{mistake}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
