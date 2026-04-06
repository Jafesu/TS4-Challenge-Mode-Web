import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { roadmapSections } from "@/lib/site-data";

export const metadata = {
  title: "Roadmap",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Development Roadmap"
        title="The roadmap frames Challenge Mode as a platform, not a one-off mod."
        description="Core framework milestones, official module development, creator tooling, and future ecosystem features all move together. The roadmap shows where the shared runtime ends and where module growth begins."
        actions={[
          { href: "/modules", label: "Browse Modules" },
          { href: "/creators", label: "Build A Module", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Milestones"
            title="Core systems, module releases, and creator support all need visible progression."
            description="This roadmap keeps the platform story clear: framework first, ecosystem growth second, creator enablement throughout."
          />

          <div className="card-grid two-up">
            {roadmapSections.map((section) => (
              <article key={section.id} id={section.id} className="surface list-card">
                <p className="eyebrow">{section.title}</p>
                <h3>{section.title}</h3>
                <ul className="feature-list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
