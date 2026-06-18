'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const navLinks = [
  { label: 'What We See',   href: '#what-we-see'   },
  { label: 'How We Think',  href: '#how-we-think'  },
  { label: 'Who We Are',    href: '#who-we-are'    },
  { label: 'What We Build', href: '#what-we-build' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const headerHeight = scrolled ? 60 : 72

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Close menu when returning to desktop ── */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  /* ── Lock body when mobile menu open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  /* ── Close on Escape ── */
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  /* ── Close menu on anchor click ── */
  const handleNavClick = () => setMenuOpen(false)

  return (
    <>
      {/* ══════════════════════════════════
          HEADER
      ══════════════════════════════════ */}
      <header
        style={{
          position:        'fixed',
          top:             0,
          left:            0,
          right:           0,
          zIndex:          50,
          transition:      'all 0.35s ease',
          backgroundColor: scrolled || menuOpen ? '#FFFFFF' : 'transparent',
          borderBottom:    scrolled
            ? '1px solid #E2E8F0'
            : '1px solid transparent',
          boxShadow: scrolled
            ? '0 1px 12px rgba(15, 76, 187, 0.06)'
            : 'none',
        }}
      >
        <div className="section-wrap">
          <div
            style={{
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'space-between',
              height:         scrolled ? '60px' : '72px',
              transition:     'height 0.35s ease',
            }}
          >

            {/* ── Logo ── */}
            <Link
              href="/"
              style={{
                display:    'flex',
                alignItems: 'center',
                flexShrink: 0,
                transition: 'transform 0.35s ease',
              }}
            >
              <Image
                src="/logo-full.png"
                alt="Prothom Analytica"
                width={200}
                height={40}
                priority
                style={{
                  height:     'auto',
                  width:      scrolled ? '152px' : '180px',
                  transition: 'all 0.35s ease',
                }}
              />
            </Link>

            {/* ── Desktop Nav ── */}
            <nav
              className="show-desktop"
              style={{
                gap:        '2.25rem',
                alignItems: 'center',
              }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* ── Desktop CTAs ── */}
            <div
              className="show-desktop"
              style={{ gap: '0.75rem', alignItems: 'center' }}
            >
              <a
                href="https://ypark.in"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
                style={{
                  fontSize:      '0.85rem',
                  fontWeight:    500,
                  color:         'var(--text-body)',
                  whiteSpace:    'nowrap',
                }}
              >
                Visit YPark →
              </a>

              <a
                href="#contact"
                className="btn-primary"
                style={{ padding: '0.5rem 1.25rem', fontSize: '0.825rem' }}
              >
                Get in Touch
              </a>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              className="show-mobile"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{
                background:     'rgba(255,255,255,0.9)',
                border:         '1px solid var(--border)',
                borderRadius:   '999px',
                cursor:         'pointer',
                padding:        '0.65rem',
                flexDirection:  'column',
                gap:            '5px',
                alignItems:     'center',
                justifyContent: 'center',
                boxShadow:      scrolled ? '0 8px 24px rgba(15, 76, 187, 0.08)' : 'none',
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display:      'block',
                    width:        '22px',
                    height:       '2px',
                    background:   'var(--text-heading)',
                    borderRadius: '2px',
                    transition:   'all 0.3s ease',
                    transform:
                      menuOpen
                        ? i === 0
                          ? 'translateY(7px) rotate(45deg)'
                          : i === 2
                          ? 'translateY(-7px) rotate(-45deg)'
                          : 'none'
                        : 'none',
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>

          </div>
        </div>
      </header>

      {/* ══════════════════════════════════
          MOBILE MENU OVERLAY
      ══════════════════════════════════ */}
      <div
        style={{
          position:       'fixed',
          top:            `${headerHeight}px`,
          left:           0,
          right:          0,
          bottom:         0,
          zIndex:         45,
          background:     'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(14px)',
          display:        'flex',
          flexDirection:  'column',
          padding:        '1.25rem 1.5rem 1.75rem',
          transition:     'opacity 0.3s ease, transform 0.3s ease',
          opacity:        menuOpen ? 1 : 0,
          pointerEvents:  menuOpen ? 'all' : 'none',
          transform:      menuOpen ? 'translateY(0)' : 'translateY(-8px)',
          borderTop:      '1px solid var(--border)',
          boxShadow:      '0 24px 60px rgba(15, 76, 187, 0.08)',
        }}
      >

        {/* Nav links */}
        <nav
          style={{
            display:       'flex',
            flexDirection: 'column',
            flex:          1,
            borderTop:     '1px solid var(--border)',
          }}
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              style={{
                fontSize:     '1.45rem',
                fontWeight:   700,
                color:        'var(--text-heading)',
                padding:      '1rem 0',
                borderBottom: '1px solid var(--border)',
                transition:   'color 0.2s ease',
                letterSpacing: '-0.02em',
                textDecoration: 'none',
                transitionDelay: `${i * 40}ms`,
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom CTAs */}
        <div
          style={{
            display:       'flex',
            flexDirection: 'column',
            gap:           '0.75rem',
            marginTop:     '1.25rem',
          }}
        >
          <a
            href="#contact"
            className="btn-primary"
            onClick={handleNavClick}
            style={{ justifyContent: 'center', fontSize: '1rem', padding: '1rem' }}
          >
            Get in Touch
          </a>
          <a
            href="https://ypark.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            onClick={handleNavClick}
            style={{ justifyContent: 'center', fontSize: '1rem', padding: '1rem' }}
          >
            Visit YPark →
          </a>
        </div>

        {/* Bottom brand line */}
        <div
          style={{
            marginTop:     '1.5rem',
            fontSize:      '0.7rem',
            color:         'var(--text-muted)',
            textAlign:     'center',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          Prothom Analytica India Pvt. Ltd.
        </div>

      </div>
    </>
  )
}