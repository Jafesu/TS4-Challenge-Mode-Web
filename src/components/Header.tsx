import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        <Link href="/" className="header-logo">
          <img src="/header_logo.png" alt="Challenge Mode" />
        </Link>
        <nav className="nav-links">
          <Link href="/modules" className="nav-link">Modules</Link>
          <Link href="/install" className="nav-link">How It Works</Link>
          <Link href="/docs" className="nav-link">Docs</Link>
          <Link href="/for-creators" className="nav-link">For Creators</Link>
          <button className="btn btn-primary" disabled style={{ padding: '8px 20px', fontSize: '0.9rem', opacity: 0.5, cursor: 'not-allowed' }}>
            Core (Coming Soon)
          </button>
        </nav>
      </div>
    </header>
  );
}
