import Image from "next/image";
import Link from "next/link";

import { navigation } from "@/lib/site-data";

const footerGroups = [
  {
    title: "Platform",
    links: [
      { href: "/modules", label: "Modules" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/install", label: "Install" },
      { href: "/download", label: "Download" },
    ],
  },
  {
    title: "Documentation",
    links: [
      { href: "/docs", label: "Docs" },
      { href: "/creators", label: "For Creators" },
      { href: "/roadmap", label: "Roadmap" },
      { href: "/community", label: "Community" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-grid">
        <div className="footer-brand">
          <Image
            src="/brand/text_logo.png"
            alt="Challenge Mode"
            width={280}
            height={80}
            className="footer-logo"
          />
          <p className="footer-copy">
            A modular challenge framework for The Sims 4 built around a core runtime,
            installable challenge packs, and a creator-ready toolkit.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title} className="footer-column">
            <p className="footer-title">{group.title}</p>
            {group.links.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>
        ))}

        <div className="footer-column">
          <p className="footer-title">Explore</p>
          {navigation.slice(0, 4).map((link) => (
            <Link key={link.href} href={link.href} className="footer-link">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
