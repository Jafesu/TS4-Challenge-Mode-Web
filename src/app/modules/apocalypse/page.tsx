import Link from 'next/link';

export default function ApocalypseModulePage() {
  return (
    <>
      <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', paddingBottom: '60px' }}>
        <div style={{ position: 'absolute', inset: '0', background: 'radial-gradient(circle at 10% 20%, rgba(234, 179, 8, 0.1) 0%, transparent 80%)', zIndex: '-1' }}></div>
        <div className="container" style={{ paddingTop: '60px' }}>
          <Link href="/modules" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            ← Back to Modules
          </Link>
          
          <div className="grid-2" style={{ alignItems: 'center', gap: '60px' }}>
            <div>
              <div className="badge badge-apoc margin-bottom-md">Official Module</div>
              <h1 style={{ fontSize: '4rem', marginBottom: '16px', color: '#FCD34D', textShadow: '0 0 30px rgba(234, 179, 8, 0.3)' }}>Apocalypse Challenge</h1>
              <p style={{ fontSize: '1.5rem', color: 'var(--color-text-main)', marginBottom: '32px' }}>
                Restore civilization after nuclear devastation.
              </p>
              
              <div className="glass-card theme-apoc margin-bottom-lg" style={{ padding: '24px', background: 'rgba(20, 34, 46, 0.8)' }}>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Status</span>
                    <span style={{ fontWeight: '600', color: 'var(--color-apoc-accent)' }}>In Development</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Version</span>
                    <span style={{ fontWeight: '600' }}>0.1.0-alpha</span>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Requires</span>
                    <span style={{ fontWeight: '600' }}>Core v1.0+</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <a href="https://simslegacychallenge.com/sims-4-apocalypse-challenge-rules/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>Official Rules</a>
                  <button className="btn btn-apoc" disabled style={{ flex: 1, opacity: 0.5, cursor: 'not-allowed' }}>Coming Soon</button>
                  <Link href="/docs" className="btn btn-secondary" style={{ flex: 1 }}>Setup Guide</Link>
                </div>
              </div>
            </div>
            
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <img src="/apocalypse_logo.png" alt="Apocalypse Module Logo" style={{ maxWidth: '100%', filter: 'drop-shadow(0 0 40px rgba(234, 179, 8, 0.2))' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: 'var(--color-dark)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '80px' }}>
            <div>
              <h2 className="margin-bottom-md text-gradient-apoc">Overview</h2>
              <p className="margin-bottom-lg" style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
                The Apocalypse Challenge transforms a classic Sims challenge into a fully automated survival experience. Set in the lost city of Glassbolt, players must rebuild society by progressing through careers while surviving radiation hazards and environmental dangers.
              </p>
              <p className="margin-bottom-lg" style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>
                This module uses Challenge Mode systems to enforce rules, track progress, and deliver structured gameplay without the need for external spreadsheets.
              </p>

              <h3 className="margin-bottom-md" style={{ color: '#FCD34D' }}>What This Module Adds</h3>
              <ul className="feature-list apoc margin-bottom-lg" style={{ fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li><strong>Radiation Exposure System:</strong> Manage ambient radiation to avoid sickness.</li>
                <li><strong>Contamination Tracking:</strong> Food, water, and objects carry contamination risks.</li>
                <li><strong>Environmental Storms:</strong> Acid rain and fallout events affect gameplay.</li>
                <li><strong>Career Unlock Progression:</strong> Each promoted career restores a specific public utility.</li>
                <li><strong>Challenge Dashboard:</strong> View all active restrictions and unlocks in real-time.</li>
                <li><strong>Unlock Notifications:</strong> Cinematic alerts when a new system is restored.</li>
                <li><strong>Survival Moodlets:</strong> Custom buffs related to survival conditions.</li>
              </ul>
              
              <h3 className="margin-bottom-md" style={{ color: '#FCD34D' }}>Challenge Structure</h3>
              <div className="glass-card theme-apoc">
                <p style={{ marginBottom: '16px', color: 'var(--color-text-main)' }}>Each career restores one part of civilization.</p>
                <p style={{ marginBottom: '16px', color: 'var(--color-text-main)' }}>Restrictions remain active until unlocked via progression.</p>
                <p style={{ marginBottom: '16px', color: 'var(--color-text-main)' }}>Only one unlock per Sim counts towards restoration.</p>
                <p style={{ color: 'var(--color-text-main)' }}>The challenge ends when all major restrictions are removed from the world.</p>
              </div>
            </div>

            <div>
              <div className="glass-card" style={{ background: 'rgba(20, 34, 46, 0.4)', borderColor: 'rgba(255,255,255,0.05)', padding: '40px' }}>
                <h3 className="text-gradient-apoc margin-bottom-md" style={{ fontFamily: 'monospace', letterSpacing: '0.1em' }}>TERMINAL // FILE 001</h3>
                
                <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  <p className="margin-bottom-md" style={{ color: 'var(--color-text-main)' }}><strong>The Glassbolt Incident</strong></p>
                  
                  <p>Date: February 11th, 21XX<br/>
                  Location: The City of Glassbolt<br/>
                  Program: Apocalypse Challenge<br/>
                  Project: RRR Phase 2</p>

                  <p className="margin-bottom-md margin-top-md">Greetings citizen.</p>

                  <p className="margin-bottom-md">No doubt you have heard of the devastation. Much of the media reports coming out of the City of Glassbolt have been sanitized to hide the truth.</p>

                  <p className="margin-bottom-md">Approximately five minutes after halftime of the Super Bowl, the Glassbolt nuclear facility suffered a catastrophic meltdown.</p>

                  <p className="margin-bottom-md" style={{ color: 'var(--color-apoc-accent)' }}>
                    The official explanation:<br/>
                    A simultaneous citywide toilet flush caused coolant pressure collapse.
                  </p>

                  <p className="margin-bottom-md" style={{ color: 'var(--color-apoc-accent)' }}>
                    The reality:<br/>
                    The reactor was experimental.<br/>
                    The fallout created unknown side effects.<br/>
                    The city was abandoned.
                  </p>

                  <p className="margin-bottom-md">Contact was lost twenty years ago.</p>

                  <p className="margin-bottom-md">
                    You are the result of the Wonder Child program.<br/>
                    Engineered for resilience.<br/>
                    Trained for survival.<br/>
                    Chosen to rebuild.
                  </p>

                  <p style={{ color: '#FCD34D', fontWeight: 'bold' }}>
                    Enter Glassbolt.<br/>
                    Restore civilization.
                  </p>
                </div>
              </div>

              <div className="margin-top-lg">
                <h3 className="margin-bottom-md">Installation Requirements</h3>
                <ul className="feature-list" style={{ fontSize: '1rem', color: 'var(--color-text-muted)' }}>
                  <li>Challenge Mode Core v1.0 or higher required</li>
                  <li>Script Mods must be enabled in Sims 4 Game Options</li>
                  <li>Base Game required (Get to Work recommended)</li>
                </ul>
                <div className="margin-top-md">
                   <Link href="/install" className="text-gradient">View full installation guide →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
