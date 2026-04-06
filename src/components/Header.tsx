"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <Link href="/" className="header-logo">
          <img src="/header_logo.png" alt="Challenge Mode" />
        </Link>
        <div className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link href="/modules" className="nav-link" onClick={() => setMenuOpen(false)}>Modules</Link>
          <Link href="/install" className="nav-link" onClick={() => setMenuOpen(false)}>How It Works</Link>
          <Link href="/docs" className="nav-link" onClick={() => setMenuOpen(false)}>Docs</Link>
          <Link href="/for-creators" className="nav-link" onClick={() => setMenuOpen(false)}>For Creators</Link>
          <button className="btn btn-primary" disabled style={{ padding: '8px 20px', fontSize: '0.9rem', opacity: 0.5, cursor: 'not-allowed' }}>
            Core (Coming Soon)
          </button>
        </nav>
      </div>
    </header>
  );
}
