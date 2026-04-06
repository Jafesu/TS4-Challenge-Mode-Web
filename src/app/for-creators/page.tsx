import Link from 'next/link';

export default function ForCreatorsPage() {
  return (
    <>
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Build your own <span className="text-gradient">challenge modules</span></h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Challenge Mode is not just a mod. It is a foundation for challenge creators who want deeper gameplay, reusable systems, and clean modular delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2" style={{ gap: '60px', alignItems: 'center' }}>
            <div>
              <h2 className="margin-bottom-md" style={{ fontSize: '2.5rem' }}>Why build on Challenge Mode?</h2>
              
              <ul className="feature-list" style={{ fontSize: '1.1rem', color: 'var(--color-text-main)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <li><strong>Reusable challenge systems:</strong> Don't reinvent the wheel. Use our built-in UI, save data, and event hooks.</li>
                <li><strong>Module discovery & initialization:</strong> The core automatically detects, initializes, and manages your module on save load.</li>
                <li><strong>Shared persistence:</strong> Store your module's custom data directly in the challenge save state safely without breaking user saves.</li>
                <li><strong>Common UI patterns:</strong> We provide the Dashboard interface, you just inject your own data, stats, and text.</li>
                <li><strong>Easier maintenance:</strong> Keep your module clean. The framework handles the dirty work of game updates.</li>
                <li><strong>Clean separation:</strong> Focus entirely on content and rules, leave the system-level interactions to the core.</li>
              </ul>
            </div>

            <div className="glass-card" style={{ padding: '40px', background: 'rgba(20, 34, 46, 0.8)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', background: 'rgba(63, 208, 163, 0.1)', borderRadius: '50%', color: 'var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                  🛠️
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem' }}>What a module can define</h3>
                </div>
              </div>
              
              <div className="grid-2" style={{ gap: '16px' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Custom Rules</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Dashboard UI</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Progression States</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>World Hazards</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Story Hooks</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Achievements</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Custom Stats</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  <strong style={{ color: 'var(--color-text-main)' }}>Gameplay Systems</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding text-center" style={{ background: 'rgba(10, 23, 32, 0.5)' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Getting Started is Simple</h2>
          
          <div className="grid-3 margin-top-lg" style={{ textAlign: 'left', marginBottom: '40px' }}>
            <div className="glass-card">
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-blue)', marginBottom: '16px' }}>01. Read the Docs</div>
              <p style={{ color: 'var(--color-text-muted)' }}>Familiarize yourself with the developer documentation, manifesto structure, and APIs.</p>
            </div>
            
            <div className="glass-card">
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-mint)', marginBottom: '16px' }}>02. Use a Template</div>
              <p style={{ color: 'var(--color-text-muted)' }}>Clone our sample module to instantly get a working boilerplate .ts4script project.</p>
            </div>
            
            <div className="glass-card">
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-green)', marginBottom: '16px' }}>03. Build and Test</div>
              <p style={{ color: 'var(--color-text-muted)' }}>Implement your systems, and use the Challenge Mode's debug capabilities to test them live.</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <Link href="/docs" className="btn btn-primary">Open Developer Docs</Link>
            <a href="https://discord.gg/g9qHDsHzrR" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Join Creator Discord</a>
          </div>
        </div>
      </section>
    </>
  );
}
