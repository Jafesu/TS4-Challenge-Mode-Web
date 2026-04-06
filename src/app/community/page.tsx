export default function CommunityPage() {
  return (
    <>
      <section className="section-padding text-center" style={{ background: 'linear-gradient(180deg, rgba(10, 23, 32, 0.8), rgba(20, 34, 46, 0.4))', paddingBottom: '60px' }}>
        <div className="container" style={{ paddingTop: '40px' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Community</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Join the conversation, report bugs, request features, or submit your own modules for the playerbase.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: '40px' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="grid-2">
            
            <a href="https://discord.gg/g9qHDsHzrR" target="_blank" rel="noopener noreferrer" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', textDecoration: 'none', transition: 'all 0.3s ease' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(88, 101, 242, 0.1)', color: '#5865F2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px' }}>
                💬
              </div>
              <h3 style={{ color: '#FFFFFF', marginBottom: '8px' }}>Official Discord</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>The best place to chat with other players, get installation help, and follow daily updates.</p>
            </a>
            
            <a href="https://patreon.com/challengemode?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink" target="_blank" rel="noopener noreferrer" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', textDecoration: 'none', transition: 'all 0.3s ease' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(255, 66, 77, 0.1)', color: '#FF424D', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px' }}>
                💖
              </div>
              <h3 style={{ color: '#FFFFFF', marginBottom: '8px' }}>Support on Patreon</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Help maintain the framework and get early access to upcoming modules by supporting the project.</p>
            </a>
            
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(234, 179, 8, 0.1)', color: '#FCD34D', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px' }}>
                🐛
              </div>
              <h3 style={{ color: '#FFFFFF', marginBottom: '8px' }}>Issue Tracker</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>Encountered a bug in the Core framework or an official module?</p>
              <button className="btn btn-secondary" style={{ padding: '6px 16px', fontSize: '0.9rem' }}>Report Bug</button>
            </div>
            
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(47, 183, 255, 0.1)', color: 'var(--color-blue)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px' }}>
                🧪
              </div>
              <h3 style={{ color: '#FFFFFF', marginBottom: '8px' }}>Testing Program</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>Help us refine early module builds by signing up for playtesting drops.</p>
              <button className="btn btn-secondary" style={{ padding: '6px 16px', fontSize: '0.9rem' }}>Join Testers</button>
            </div>
            
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(63, 208, 163, 0.1)', color: 'var(--color-mint)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px' }}>
                📦
              </div>
              <h3 style={{ color: '#FFFFFF', marginBottom: '8px' }}>Module Submissions</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }}>Built your own Challenge Mode pack? Share it with the community here.</p>
              <button className="btn btn-secondary" style={{ padding: '6px 16px', fontSize: '0.9rem' }}>Submit Module</button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
