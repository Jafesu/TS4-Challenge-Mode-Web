import Link from 'next/link';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container flex-responsive" style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
          <div className="hero-content animate-fade-in">
            <div className="badge badge-outline margin-bottom-sm">Challenge Mode Framework</div>
            <h1 className="hero-title">
              Bring Sims Challenges <br/>
              <span className="text-gradient">Into The Game</span>
            </h1>
            <p className="hero-subtitle">
              Install the core framework once, then expand your game with challenge modules that add rules, progression systems, hazards, UI, and entirely new ways to play Sims challenges.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                Core (Coming Soon)
              </button>
              <Link href="/modules" className="btn btn-secondary">
                Browse Challenge Modules
              </Link>
            </div>
            <p className="margin-bottom-sm" style={{ marginTop: '24px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              Built for players who want deeper challenge gameplay and creators who want a foundation to build on.
            </p>
          </div>
          
          <div className="hero-visual animate-fade-in delay-2" style={{ flex: 1, position: 'relative' }}>
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden', height: '400px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: 'rgba(20, 34, 46, 0.9)', padding: '16px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '600' }}>Challenge Dashboard</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-green)' }}>● Active</span>
              </div>
              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '16px', borderLeft: '4px solid var(--color-green)' }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Active Modules</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Apocalypse Challenge v1.2</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '16px', borderLeft: '4px solid var(--color-blue)' }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Systems Running</h4>
                  <ul style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', listStyle: 'none' }}>
                    <li>✓ Rule Enforcement Engine</li>
                    <li>✓ Progression Tracking</li>
                    <li>✓ Environmental Hazards</li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'var(--color-blue)', filter: 'blur(50px)', opacity: '0.2', zIndex: '-1' }}></div>
            <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '100px', height: '100px', background: 'var(--color-green)', filter: 'blur(50px)', opacity: '0.2', zIndex: '-1' }}></div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: 'rgba(10, 23, 32, 0.4)' }}>
        <div className="container">
          <div className="text-center margin-bottom-lg" style={{ maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Most Sims challenges exist <span className="text-gradient">outside the game.</span></h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
              Written in documents, spreadsheets, and house rules that players must manually enforce. Challenge Mode changes that.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-main)', marginTop: '24px', fontWeight: '500' }}>
              Instead of remembering rules, the game enforces them. Instead of tracking progress manually, the framework tracks it automatically.
            </p>
          </div>

          <div className="grid-3 animate-fade-in delay-2">
            <div className="glass-card text-center">
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(110, 235, 131, 0.1)', color: 'var(--color-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '1.5rem' }}>
                ⚙️
              </div>
              <h3 className="margin-bottom-sm">Core Framework</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                The shared runtime that provides systems used by all modules, like UI dashboards, persistence, and rule engines.
              </p>
            </div>
            <div className="glass-card text-center">
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(47, 183, 255, 0.1)', color: 'var(--color-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '1.5rem' }}>
                🧩
              </div>
              <h3 className="margin-bottom-sm">Challenge Modules</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                Installable content packs that plug into the framework to add specific challenge rules, progression, and mechanics.
              </p>
            </div>
            <div className="glass-card text-center">
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(63, 208, 163, 0.1)', color: 'var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '1.5rem' }}>
                🛠️
              </div>
              <h3 className="margin-bottom-sm">Creator Support</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                Developers can build modules using our shared systems, UI components, and documented lifecycle hooks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Simple Modular Design</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-green)', color: 'var(--color-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>1</div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Install the Core Framework</h4>
                    <p style={{ color: 'var(--color-text-muted)' }}>The Challenge Mode Core provides the shared systems used by all challenge modules.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-blue)', color: 'var(--color-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>2</div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Add Challenge Modules</h4>
                    <p style={{ color: 'var(--color-text-muted)' }}>Install one or more challenge modules to add specific gameplay experiences to your game.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-mint)', color: 'var(--color-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>3</div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Activate In Game</h4>
                    <p style={{ color: 'var(--color-text-muted)' }}>Start a challenge directly inside your save and let the framework manage the rules automatically.</p>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '40px' }}>
                <Link href="/install" className="btn btn-secondary">Read Install Guide</Link>
              </div>
            </div>
            
            <div style={{ padding: '20px' }}>
              <div className="glass-card" style={{ padding: '40px', background: 'linear-gradient(135deg, rgba(20,34,46,0.9), rgba(10,23,32,0.9))' }}>
                <h3 className="margin-bottom-lg" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>Modules Can Add:</h3>
                <ul className="feature-list" style={{ fontSize: '1.1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Rule enforcement</li>
                  <li>Progress tracking</li>
                  <li>Challenge dashboards</li>
                  <li>Environmental hazards</li>
                  <li>Custom gameplay systems</li>
                  <li>Unlock progression</li>
                  <li>Achievements</li>
                  <li>Story integration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', inset: '0', background: 'url(/apocalypse_bg.jpg) center/cover', opacity: '0.1', zIndex: '-1' }}></div>
        <div className="container">
          <div className="text-center margin-bottom-lg">
            <div className="badge badge-apoc margin-bottom-sm">Featured Module</div>
            <h2 style={{ fontSize: '3rem' }}>Apocalypse <span className="text-gradient-apoc">Challenge</span></h2>
          </div>

          <div className="glass-card theme-apoc" style={{ display: 'flex', flexDirection: 'column', flexWrap: 'wrap', gap: '40px', padding: '40px' }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '16px', color: '#FCD34D' }}>Restore Civilization.</h3>
              <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '24px', lineHeight: '1.8' }}>
                Rebuild civilization in the ruined city of Glassbolt. Survive radiation exposure, restore lost infrastructure through career progression, and fight to bring society back from collapse.
              </p>
              
              <ul className="feature-list apoc margin-bottom-lg">
                <li>Career-based civilization restoration</li>
                <li>Radiation exposure system & world contamination</li>
                <li>Challenge progression dashboard</li>
                <li>Environmental hazards & survival moodlets</li>
              </ul>
              
              <Link href="/modules/apocalypse" className="btn btn-apoc">
                View Apocalypse Challenge
              </Link>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <img src="/apocalypse_logo.png" alt="Apocalypse Module" style={{ maxWidth: '100%', maxHeight: '250px', filter: 'drop-shadow(0 0 20px rgba(234, 179, 8, 0.4))' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="text-center margin-bottom-lg">
            <h2 style={{ fontSize: '2.5rem' }}>Built For <span className="text-gradient">Players And Creators</span></h2>
          </div>

          <div className="grid-2">
            <div className="glass-card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--color-green)' }}>For Players</h3>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Challenge Gameplay That Feels Native</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Challenge Mode integrates challenges into gameplay instead of treating them like external rules.</p>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Automatic Tracking</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>No spreadsheets. No manual tracking. The framework handles everything.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Expandable Experience</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Install new modules anytime without replacing your core framework.</p>
              </div>
            </div>

            <div className="glass-card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--color-blue)' }}>For Creators</h3>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Build On A Framework</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Use Challenge Mode systems instead of rebuilding challenge infrastructure.</p>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Module Lifecycle APIs</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Hook into save loading, rule validation, UI, and events.</p>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Shared Persistence</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Store challenge data without writing your own save systems.</p>
              </div>
              <Link href="/for-creators" className="text-gradient" style={{ fontWeight: '600' }}>Read Developer Docs →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding text-center" style={{ background: 'linear-gradient(180deg, transparent, rgba(110, 235, 131, 0.05))', paddingBottom: '120px' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Start Your <span className="text-gradient">First Challenge</span></h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto 40px' }}>
            Install Challenge Mode Core and begin transforming your Sims challenge experience today.
          </p>
          <div className="hero-buttons" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" disabled style={{ padding: '16px 36px', fontSize: '1.1rem', opacity: 0.5, cursor: 'not-allowed' }}>
              Core (Coming Soon)
            </button>
            <Link href="/modules" className="btn btn-secondary" style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
              Browse Modules
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
