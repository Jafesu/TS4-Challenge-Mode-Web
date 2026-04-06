import Link from 'next/link';

export default function DocsPage() {
  return (
    <>
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))', paddingBottom: '60px' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Documentation</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Everything you need to know to install, configure, and develop for Challenge Mode.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: '40px' }}>
        <div className="container">
          <div className="grid-2">
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--color-mint)', marginBottom: '8px' }}>User Docs</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Guides and troubleshooting for players.</p>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                <Link href="/install" className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent', transition: 'all 0.2s ease', cursor: 'pointer', display: 'block' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Installation Guide</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Step-by-step setup instructions.</p>
                </Link>
                
                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Compatibility</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Learn which mods work well with Challenge Mode.</p>
                </div>
                
                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Save file safety</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>How Challenge Mode injects data safely.</p>
                </div>

                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>FAQ / Troubleshooting</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Common errors and solutions.</p>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--color-blue)', marginBottom: '8px' }}>Developer Docs</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Technical references for module creators.</p>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Module architecture</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>How a module registers with the core runtime.</p>
                </div>
                
                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Manifest & Packaging</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Standard formats for packaging a .ts4script module.</p>
                </div>
                
                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Framework APIs</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Event systems, UI hooks, and shared persistence.</p>
                </div>

                <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderColor: 'transparent' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--color-text-main)' }}>Lifecycle Hooks</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>on_save_load, on_startup, on_sim_spawn, etc.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
