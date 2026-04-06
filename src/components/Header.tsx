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
          {menuOpen ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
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
