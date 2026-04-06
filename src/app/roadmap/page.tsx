export default function RoadmapPage() {
  return (
    <>
      <section className="section-padding text-center" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))', paddingBottom: '60px' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Development <span className="text-gradient">Roadmap</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            A look ahead at what's coming to the Challenge Mode framework and its official modules.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: '40px' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div className="glass-card margin-bottom-lg" style={{ padding: '40px' }}>
            <h2 className="text-gradient margin-bottom-md" style={{ fontSize: '1.8rem' }}>Core Framework Features</h2>
            <ul className="feature-list" style={{ color: 'var(--color-text-main)', fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li><strong>Module Loader & Initializer</strong> <span className="badge badge-outline" style={{ background: 'var(--color-green)', color: 'var(--color-dark)', marginLeft: '8px' }}>Done</span></li>
              <li><strong>Rule Enforcement Engine</strong> <span className="badge badge-outline" style={{ background: 'var(--color-green)', color: 'var(--color-dark)', marginLeft: '8px' }}>Done</span></li>
              <li><strong>In-game Challenge Dashboard API</strong> <span className="badge badge-outline" style={{ background: 'var(--color-mint)', color: 'var(--color-dark)', marginLeft: '8px' }}>In Progress</span></li>
              <li><strong>Persistence Framework (Save data)</strong> <span className="badge badge-outline" style={{ background: 'var(--color-mint)', color: 'var(--color-dark)', marginLeft: '8px' }}>In Progress</span></li>
              <li><strong>Module Registry & In-game Browser</strong> <span className="badge badge-outline" style={{ marginLeft: '8px' }}>Planned</span></li>
              <li><strong>Creator GUI Tools</strong> <span className="badge badge-outline" style={{ marginLeft: '8px' }}>Planned</span></li>
            </ul>
          </div>

          <div className="glass-card margin-bottom-lg theme-apoc" style={{ padding: '40px' }}>
            <h2 className="text-gradient-apoc margin-bottom-md" style={{ fontSize: '1.8rem' }}>Official Modules</h2>
            <ul className="feature-list apoc" style={{ color: 'var(--color-text-main)', fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li><strong>Apocalypse Challenge</strong> <span className="badge badge-apoc" style={{ marginLeft: '8px' }}>Alpha</span> - Core loop, 5 careers, radiation hazards.</li>
              <li><strong>Legacy Challenge</strong> <span className="badge badge-outline" style={{ marginLeft: '8px' }}>Planned</span> - UI tracking, succession laws, automatic scoring.</li>
              <li><strong>Off-The-Grid Survival</strong> <span className="badge badge-outline" style={{ marginLeft: '8px' }}>Idea</span> - Hardcore needs, weather exposure, crafting focus.</li>
            </ul>
          </div>

          <div className="glass-card" style={{ padding: '40px' }}>
            <h2 className="text-gradient margin-bottom-md" style={{ fontSize: '1.8rem' }}>Creator SDK & Docs</h2>
            <ul className="feature-list" style={{ color: 'var(--color-text-main)', fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li><strong>Event Hooks Documentation</strong> <span className="badge badge-outline" style={{ background: 'var(--color-mint)', color: 'var(--color-dark)', marginLeft: '8px' }}>In Progress</span></li>
              <li><strong>Module Manifest Standard</strong> <span className="badge badge-outline" style={{ background: 'var(--color-green)', color: 'var(--color-dark)', marginLeft: '8px' }}>Done</span></li>
              <li><strong>TS4Script Web Template</strong> <span className="badge badge-outline" style={{ marginLeft: '8px' }}>Planned</span></li>
            </ul>
          </div>

        </div>
      </section>
    </>
  );
}
