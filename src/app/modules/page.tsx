import ModuleCard from '@/components/ModuleCard';

export default function ModulesPage() {
  const modules = [
    {
      id: 'apocalypse',
      name: 'Apocalypse Challenge',
      status: 'In Development',
      version: '0.1.0-alpha',
      requiredCore: '1.x',
      description: 'A nuclear survival challenge where each career restores a part of civilization. Players must survive environmental hazards while unlocking systems.',
      features: [
        'Career unlock progression',
        'Radiation survival mechanics',
        'World hazard systems',
        'Challenge UI dashboard',
        'Rule enforcement engine integration'
      ],
      theme: 'apoc' as const
    },
    {
      id: 'legacy',
      name: 'Legacy Challenge',
      status: 'Planned',
      version: 'N/A',
      requiredCore: '1.x',
      description: 'The classic 10-generation legacy challenge, fully tracked with succession laws, structured heir selection, and automatic score tallying.',
      features: [
        'Automatic score tracking',
        'Succession law enforcement',
        'Generation tracking UI',
        'Spouse requirements validation'
      ],
      theme: 'default' as const
    },
    {
      id: 'survival',
      name: 'Off-The-Grid Survival',
      status: 'Planned',
      version: 'N/A',
      requiredCore: '1.x',
      description: 'A harsh survival simulation where your lot is constantly challenged by weather, scarce resources, and complex crafting needs.',
      features: [
        'Resource scarcity engine',
        'Weather exposure mechanics',
        'Custom crafting requirements',
        'Survival difficulty settings'
      ],
      theme: 'default' as const
    }
  ];

  return (
    <>
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))', paddingBottom: '60px' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Challenge <span className="text-gradient">Modules</span></h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              Challenge modules expand Challenge Mode by adding structured gameplay experiences. Each module is installed separately and integrates automatically with the core framework.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: '40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="badge badge-outline" style={{ background: 'var(--color-mint)', color: 'var(--color-dark)', cursor: 'pointer' }}>All Modules</button>
              <button className="badge badge-outline" style={{ background: 'transparent', cursor: 'pointer' }}>Released</button>
              <button className="badge badge-outline" style={{ background: 'transparent', cursor: 'pointer' }}>In Development</button>
            </div>
          </div>

          <div className="grid-3">
            {modules.map(mod => (
              <ModuleCard key={mod.id} {...mod} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
