import Link from 'next/link';

export default function DownloadPage() {
  return (
    <>
      <section className="section-padding text-center" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))', paddingBottom: '60px' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Downloads</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
            Get the core framework and official modules safely directly from here.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: '40px' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div className="glass-card margin-bottom-lg" style={{ padding: '40px', borderTop: '4px solid var(--color-mint)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', flexWrap: 'wrap', gap: '30px', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div className="badge badge-outline margin-bottom-sm">Required for all modules</div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Core Framework</h2>
                <div style={{ display: 'flex', gap: '16px', color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '0.9rem' }}>
                  <span><strong>Version:</strong> 1.0.0</span>
                  <span>|</span>
                  <span><strong>Released:</strong> Just now</span>
                </div>
                <p style={{ color: 'var(--color-text-main)', marginBottom: '24px', maxWidth: '500px' }}>
                  The shared runtime engine. You only need to install this once in your Mods folder.
                </p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <button className="btn btn-primary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>Coming Soon</button>
                  <button className="btn btn-secondary">View Changelog</button>
                </div>
              </div>
              <div style={{ width: '80px', height: '80px', background: 'rgba(63, 208, 163, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-mint)', fontSize: '2rem', flexShrink: 0 }}>
                ⚙️
              </div>
            </div>
          </div>

          <h3 className="margin-bottom-md" style={{ fontSize: '1.8rem', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Available Modules</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="glass-card theme-apoc" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '1.25rem', color: '#FCD34D' }}>Apocalypse Challenge</h4>
                  <span className="badge badge-apoc" style={{ fontSize: '0.7rem' }}>Official</span>
                </div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>v0.1.0-alpha • Requires Core v1.x</p>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Link href="/modules/apocalypse" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Details</Link>
                <button className="btn btn-apoc" disabled style={{ padding: '8px 24px', fontSize: '0.9rem', opacity: 0.5, cursor: 'not-allowed' }}>Coming Soon</button>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: '0.6', pointerEvents: 'none' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '1.25rem' }}>Legacy Challenge</h4>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', fontSize: '0.7rem' }}>Planned</span>
                </div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Not yet available</p>
              </div>
              <div>
                <button className="btn btn-secondary" disabled style={{ padding: '8px 24px', fontSize: '0.9rem', opacity: '0.5' }}>Coming Soon</button>
              </div>
            </div>
            
            <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: '0.6', pointerEvents: 'none' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '1.25rem' }}>Off-The-Grid Survival</h4>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', fontSize: '0.7rem' }}>Planned</span>
                </div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Not yet available</p>
              </div>
              <div>
                <button className="btn btn-secondary" disabled style={{ padding: '8px 24px', fontSize: '0.9rem', opacity: '0.5' }}>Coming Soon</button>
              </div>
            </div>
          </div>

          <div className="margin-top-lg text-center" style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.1)' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              Are you not sure how to install these files? <Link href="/install" style={{ color: 'var(--color-mint)' }}>Read the installation guide</Link> before proceeding.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
