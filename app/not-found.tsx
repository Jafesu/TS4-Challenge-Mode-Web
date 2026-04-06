import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="surface empty-state">
          <p className="eyebrow">Page Not Found</p>
          <h1>This part of the Challenge Mode site does not exist yet.</h1>
          <p className="card-copy">
            Return to the homepage, browse the module registry, or jump into the install guide.
          </p>
          <div className="card-actions">
            <Link href="/" className="button">
              Go Home
            </Link>
            <Link href="/modules" className="button secondary">
              Browse Modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
