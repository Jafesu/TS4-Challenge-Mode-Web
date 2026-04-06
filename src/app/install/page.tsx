import Link from 'next/link';

export default function InstallPage() {
  return (
    <>
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="badge badge-outline margin-bottom-sm">Setup Guide</div>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>How to <span className="text-gradient">Install</span></h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Setting up Challenge Mode is easy. Just grab the core framework, pick your modules, and make sure script mods are enabled.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid-2" style={{ gap: '60px' }}>
            <div>
              <h2 className="margin-bottom-md" style={{ fontSize: '2rem' }}>Installation Steps</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', borderLeft: '2px solid rgba(63, 208, 163, 0.2)', paddingLeft: '30px', position: 'relative' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-46px', top: '0', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-dark)', border: '2px solid var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>1</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Download Challenge Mode Core</h3>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: '12px' }}>The Core is required for all challenge modules to run.</p>
                  <button disabled className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem', opacity: 0.5, cursor: 'not-allowed' }}>Core Framework (In Dev)</button>
                </div>
                
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-46px', top: '0', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-dark)', border: '2px solid var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>2</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Extract to Mods folder</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>Place the `.ts4script` and `.package` files inside: <br/><code style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem' }}>Documents/Electronic Arts/The Sims 4/Mods</code></p>
                </div>

                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-46px', top: '0', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-dark)', border: '2px solid var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>3</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Download Challenge Modules</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>Pick any challenge pack you want to play, like the <Link href="/modules/apocalypse" style={{ color: 'var(--color-mint)' }}>Apocalypse Challenge</Link>.</p>
                </div>

                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-46px', top: '0', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-dark)', border: '2px solid var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>4</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Place modules alongside the core</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>Extract the module files into your Mods folder. Do not place script files more than one folder deep.</p>
                </div>

                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-46px', top: '0', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-dark)', border: '2px solid var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>5</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Enable Script Mods</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>In the game, go to: <strong>Game Options → Other → Enable Script Mods</strong>. Apply changes.</p>
                </div>

                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-46px', top: '0', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-dark)', border: '2px solid var(--color-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', zIndex: 2 }}>6</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Launch Game</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>Restart The Sims 4. The Challenge Mode system will now load on your next save.</p>
                </div>
              </div>
            </div>

            <div>
              <div className="glass-card margin-bottom-lg" style={{ background: 'rgba(234, 179, 8, 0.05)', borderColor: 'rgba(234, 179, 8, 0.2)' }}>
                <h3 className="margin-bottom-md" style={{ color: '#FCD34D', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>⚠️</span> Common Mistakes
                </h3>
                <ul className="feature-list" style={{ color: 'var(--color-text-main)' }}>
                  <li style={{ marginBottom: '16px' }}><strong>Zip not extracted:</strong> You must extract the .zip files. The game cannot read .ts4script from inside a zip.</li>
                  <li style={{ marginBottom: '16px' }}><strong>Too many nested folders:</strong> Script mods (.ts4script) will not load if placed deeper than one subfolder within your Mods directory.</li>
                  <li style={{ marginBottom: '16px' }}><strong>Script mods disabled:</strong> Ensure both Custom Content AND Script Mods are enabled in game options.</li>
                  <li><strong>Version mismatch:</strong> Using an old core framework version with a new module. Always check minimum requirements.</li>
                </ul>
              </div>

              <div className="glass-card">
                <h3 className="margin-bottom-md">Requirements</h3>
                <ul style={{ listStyle: 'none', color: 'var(--color-text-muted)' }}>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✔️ The Sims 4 Base Game</li>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✔️ Game Version 1.100+ or newer</li>
                  <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✔️ Script Mods Enabled</li>
                  <li style={{ padding: '12px 0' }}>✔️ Challenge Mode Core installed (for modules)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding text-center" style={{ background: 'rgba(10, 23, 32, 0.5)' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Still need help?</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '32px' }}>
            Check out the official documentation or join the Discord for troubleshooting.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <Link href="/docs" className="btn btn-primary">Read Documentation</Link>
            <a href="https://discord.gg/g9qHDsHzrR" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Join Discord</a>
          </div>
        </div>
      </section>
    </>
  );
}
