import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { communityPaths, communityTracks, discordInviteUrl } from "@/lib/site-data";

export const metadata = {
  title: "Community",
};

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Challenge Mode grows through players, testers, and creators working against the same framework."
        description="The community side of the platform is centered on testing, feedback, module submissions, roadmap review, and creator collaboration."
        actions={[
          { href: discordInviteUrl, label: "Join Discord", external: true },
          { href: "/creators", label: "Open Creator Guide", variant: "secondary" },
        ]}
      />

      <section className="section">
        <div className="section-inner stack-gap">
          <div className="surface cta-panel">
            <div>
              <p className="eyebrow">Discord</p>
              <h2>Join the Challenge Mode community server.</h2>
              <p className="card-copy">
                Follow development, talk with players and creators, share module feedback, and
                stay close to framework updates.
              </p>
            </div>
            <div className="hero-actions">
              <Link
                href={discordInviteUrl}
                className="button"
                target="_blank"
                rel="noreferrer"
              >
                Open Discord Invite
              </Link>
            </div>
          </div>

          <SectionHeading
            eyebrow="Community Paths"
            title="Every contributor type has a clear way into the ecosystem."
            description="Players validate module value, testers stress compatibility, and creators expand the registry."
          />

          <div className="card-grid three-up">
            {communityPaths.map((item) => (
              <article key={item.title} className="surface feature-card">
                <h3>{item.title}</h3>
                <p className="card-copy">{item.description}</p>
                <Link
                  href={item.href}
                  className="text-link"
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                >
                  {item.action}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner card-grid three-up">
          {communityTracks.map((track) => (
            <article key={track.title} className="surface list-card">
              <p className="eyebrow">{track.title}</p>
              <h3>{track.title} In The Ecosystem</h3>
              <ul className="feature-list">
                {track.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
