import Link from 'next/link';

interface ModuleProps {
  id: string;
  name: string;
  status: string;
  version: string;
  requiredCore: string;
  description: string;
  features: string[];
  theme?: 'default' | 'apoc';
}

export default function ModuleCard({ id, name, status, version, requiredCore, description, features, theme = 'default' }: ModuleProps) {
  const isApoc = theme === 'apoc';
  
  return (
    <div className={`glass-card ${isApoc ? 'theme-apoc' : ''}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.5rem', color: isApoc ? '#FCD34D' : '#ffffff' }}>{name}</h3>
        <div className={`badge ${isApoc ? 'badge-apoc' : 'badge-outline'}`}>{status}</div>
      </div>
      
      <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
        <span><strong>Ver:</strong> {version}</span>
        <span>|</span>
        <span><strong>Core:</strong> {requiredCore}</span>
      </div>
      
      <p style={{ color: 'var(--color-text-main)', marginBottom: '24px', flex: 1 }}>{description}</p>
      
      <div style={{ marginBottom: '32px' }}>
        <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Features</h4>
        <ul className="feature-list" style={{ fontSize: '0.9rem', margin: 0, padding: 0 }}>
          {features.slice(0, 3).map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
          {features.length > 3 && <li>+ {features.length - 3} more systems</li>}
        </ul>
      </div>
      
      <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
        <Link href={`/modules/${id}`} className={isApoc ? 'btn btn-apoc' : 'btn btn-primary'} style={{ flex: 1 }}>
          View Module
        </Link>
        <button className="btn btn-secondary" disabled style={{ flex: 1, opacity: 0.5, cursor: 'not-allowed' }}>
          Coming Soon
        </button>
      </div>
    </div>
  );
}
