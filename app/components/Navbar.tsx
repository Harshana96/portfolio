'use client'
import { useState, useEffect } from 'react'

const links = ['about', 'skills', 'projects', 'experience', 'articles']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('about')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = links.map(id => document.getElementById(id))
      const current = sections.find(s => {
        if (!s) return false
        const rect = s.getBoundingClientRect()
        return rect.top <= 120 && rect.bottom >= 120
      })
      if (current) setActive(current.id)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 2rem',
      background: scrolled ? 'rgba(8,12,20,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(26,37,64,0.8)' : 'none',
      transition: 'all 0.3s ease',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Logo */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--cyan)', letterSpacing: '0.05em' }}>
        <span style={{ color: 'var(--violet)' }}>~/</span>harshana
      </div>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden-mobile">
        {links.map(link => (
          <a
            key={link}
            href={`#${link}`}
            className={`nav-link ${active === link ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
        <a
          href="mailto:harshana@example.com"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '6px 16px',
            border: '1px solid var(--cyan)',
            color: 'var(--cyan)',
            borderRadius: '4px',
            transition: 'all 0.2s',
            textDecoration: 'none',
          }}
          onMouseEnter={e => {
            (e.target as HTMLElement).style.background = 'var(--cyan)'
            ;(e.target as HTMLElement).style.color = 'var(--bg)'
          }}
          onMouseLeave={e => {
            (e.target as HTMLElement).style.background = 'transparent'
            ;(e.target as HTMLElement).style.color = 'var(--cyan)'
          }}
        >
          Hire Me
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text)', padding: '4px', display: 'none',
        }}
      >
        <div style={{ width: '20px', height: '14px', position: 'relative' }}>
          {[0, 6, 12].map(top => (
            <span key={top} style={{
              position: 'absolute', top, left: 0, right: 0,
              height: '2px', background: 'var(--cyan)', borderRadius: '2px',
            }} />
          ))}
        </div>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '64px', left: 0, right: 0,
          background: 'rgba(8,12,20,0.98)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border)',
          padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem',
        }}>
          {links.map(link => (
            <a
              key={link}
              href={`#${link}`}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
