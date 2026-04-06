import { ModuleRegistry } from "@/components/module-registry";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Modules",
};

export default function ModulesPage() {
  return (
    <>
      <PageHero
        eyebrow="Challenge Module Registry"
        title="Browse the growing Challenge Mode ecosystem."
        description="Challenge modules expand Challenge Mode by adding structured gameplay experiences. Each module installs separately and integrates with the core framework through shared systems, compatibility rules, and creator-facing architecture."
        actions={[
          { href: "/download", label: "Download Core Framework" },
          { href: "/creators", label: "Build A Module", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Registry"
            title="Released builds, in-development modules, and roadmap tracks live together here."
            description="Use the filters to separate release state, source, and gameplay type as the module library grows."
          />
          <ModuleRegistry />
        </div>
      </section>
    </>
  );
}
