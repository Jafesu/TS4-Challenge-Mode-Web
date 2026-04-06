import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img src="/text_logo.png" alt="Challenge Mode" style={{ height: '30px', marginBottom: '20px' }} />
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', maxWidth: '300px' }}>
              A modular challenge framework for The Sims 4. Install the core once, then expand your game with challenge modules.
            </p>
          </div>
          <div>
            <h4 className="footer-title">Platform</h4>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/modules">Browse Modules</Link></li>
              <li><span style={{ color: 'var(--color-text-muted)' }}>Core (In Dev)</span></li>
              <li><Link href="/roadmap">Roadmap</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-title">Resources</h4>
            <ul className="footer-links">
              <li><Link href="/install">How It Works</Link></li>
              <li><Link href="/docs">Documentation</Link></li>
              <li><Link href="/for-creators">For Creators</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-title">Community</h4>
            <ul className="footer-links">
              <li><a href="https://discord.gg/g9qHDsHzrR" target="_blank" rel="noopener noreferrer">Discord Server</a></li>
              <li><a href="https://patreon.com/challengemode?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink" target="_blank" rel="noopener noreferrer">Support on Patreon</a></li>
              <li><Link href="/community">Join Testing</Link></li>
              <li><a href="#">Report a Bug</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Challenge Mode Framework. Not affiliated with Electronic Arts.</p>
        </div>
      </div>
    </footer>
  );
}
