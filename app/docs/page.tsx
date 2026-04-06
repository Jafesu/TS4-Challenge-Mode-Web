import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { developerDocs, faqItems, userDocs } from "@/lib/site-data";

export const metadata = {
  title: "Docs",
};

export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title="User guidance and creator guidance live side by side."
        description="Challenge Mode is both a player-facing framework and a creator-facing foundation. The docs structure reflects that split so installs, updates, architecture, packaging, and APIs are easy to navigate."
        actions={[
          { href: "/install", label: "Install Guide" },
          { href: "/creators", label: "Creator Guide", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="Documentation Tracks"
            title="Separate user docs from developer docs."
            description="Players need reliable install and support guidance. Creators need framework architecture, hooks, and packaging rules."
          />

          <div className="card-grid two-up">
            <article className="surface list-card">
              <p className="eyebrow">User Documentation</p>
              <h3>Everything needed to install, update, and safely run challenge modules.</h3>
              <ul className="feature-list">
                {userDocs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="surface list-card">
              <p className="eyebrow">Developer Documentation</p>
              <h3>The framework reference for module creators and challenge system developers.</h3>
              <ul className="feature-list">
                {developerDocs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner stack-gap">
          <SectionHeading
            eyebrow="FAQ"
            title="Common framework questions."
            description="Challenge Mode is designed as a framework first, so the basics around installs, compatibility, saves, and modules should be obvious fast."
          />

          <div className="faq-grid">
            {faqItems.map((item) => (
              <details key={item.question} className="surface faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
