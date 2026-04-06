import { ModuleCard } from "@/components/module-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { apocalypseModule, modules } from "@/lib/site-data";
import Link from "next/link";

export const metadata = {
  title: "Download",
};

export default function DownloadPage() {
  return (
    <>
      <PageHero
        eyebrow="Download Center"
        title="Start with the core framework, then add the challenge packs you want."
        description="Challenge Mode Core is required for every module. The download center keeps the framework, module details, install guidance, and compatibility messaging in one place."
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Core Framework"
            title="Challenge Mode Core is the shared runtime behind every module."
            description="Install the core once, keep it beside your modules, and use the install guide to confirm the framework loads correctly."
          />

          <div id="core-framework" className="surface core-download-card">
            <div>
              <p className="eyebrow">Required Package</p>
              <h2>Challenge Mode Core</h2>
              <p className="card-copy">
                Shared systems, module loading, rule enforcement support, challenge UI surfaces,
                progress tracking, and persistence live in the core framework.
              </p>
            </div>
            <div className="core-download-actions">
              <Link href="/install" className="button">
                Install Guide
              </Link>
              <Link href="/docs" className="button secondary">
                Read Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Modules"
            title="Choose a module track after the core framework is in place."
            description="The flagship module is highlighted below, followed by the official roadmap tracks that will grow the ecosystem."
          />

          <div className="card-grid single-column">
            <ModuleCard module={apocalypseModule} />
          </div>

          <div className="card-grid three-up">
            {modules.slice(1).map((module) => (
              <ModuleCard key={module.slug} module={module} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
