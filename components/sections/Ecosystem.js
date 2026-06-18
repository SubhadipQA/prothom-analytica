'use client'

import { useEffect, useRef } from 'react'

const products = [
  {
    id:       '01',
    name:     'YPARK',
    tag:      'Customer App',
    focus:    'Demand entry point',
    //status:   'coming-soon',
    //statusLabel: 'Coming Soon',
    desc:     'People travelling with a two-wheeler or four-wheeler can secure verified parking before they leave. No circling. No guesswork. Parking confirmed before the journey begins.',
    points: [
      'Advance booking before travel',
      'Verified parking locations',
      'Real-time availability',
    ],
    href: 'https://ypark.in',
  },
  {
    id:       '02',
    name:     'YPARTNER',
    tag:      'Owner & Staff App',
    focus:    'Operational core',
    featured: true,
    //status:   'live',
    //statusLabel: 'Live Now',
    desc:     'Parking owners and on-ground staff manage day-to-day operations from one place: entries, exits, payments, and revenue visibility across the site.',
    points: [
      'Entry & exit management',
      'Payment recording & tracking',
      'Transparent daily, monthly, and yearly revenue with no hidden leakage',
    ],
    href: 'https://ypark.in',
  },
  {
    id:       '03',
    name:     'YADMIN',
    tag:      'Multi-Zone Dashboard',
    focus:    'Oversight layer',
    //status:   'coming-soon',
    //statusLabel: 'Coming Soon',
    desc:     'For organizations managing multiple parking locations — government bodies, mall chains, corporates. One dashboard for revenue, occupancy, and compliance across every zone.',
    points: [
      'Consolidated revenue view',
      'Occupancy & peak analytics',
      'Multi-zone management',
    ],
    href: 'https://ypark.in',
  },
]

export default function Ecosystem() {
  const headerRef = useRef(null)
  const cardRefs  = useRef([])
  const flowRef   = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    const all = [headerRef.current, flowRef.current, ...cardRefs.current]
    all.forEach((el) => { if (el) observer.observe(el) })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="what-we-build"
      style={{ background: 'var(--bg-page)' }}
      className="section-pad"
    >
      <div className="section-wrap">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className="reveal mobile-stack-2"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 '3rem',
            alignItems:          'flex-end',
            marginBottom:        '2rem',
            paddingBottom:       '2.5rem',
            borderBottom:        '1px solid var(--border)',
          }}
        >
          <div>
            <span className="eyebrow">What We Build</span>
            <h2
              style={{
                fontSize:      'clamp(1.75rem, 3.5vw, 2.5rem)',
                fontWeight:    800,
                color:         'var(--text-heading)',
                letterSpacing: '-0.025em',
                lineHeight:    1.15,
                marginTop:     '0.25rem',
              }}
            >
              One operating system.
              <br />Three connected layers.
            </h2>
          </div>
          <div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', lineHeight: 1.8 }}>
              YPark is our first full-stack operating system for parking.
              One layer serves demand, one runs the field, and one gives
              operators visibility across the network.
            </p>
            <a
              href="https://ypark.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display:       'inline-flex',
                alignItems:    'center',
                gap:           '0.4rem',
                marginTop:     '1.25rem',
                fontSize:      '0.85rem',
                fontWeight:    600,
                color:         'var(--accent)',
                textDecoration:'none',
                transition:    'gap 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.gap = '0.7rem'}
              onMouseLeave={(e) => e.currentTarget.style.gap = '0.4rem'}
            >
              Visit YPARK
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* ══════════════════════════════
            FLOW DIAGRAM — how they connect
        ══════════════════════════════ */}
        <div
          ref={flowRef}
          className="reveal"
          style={{
            display:        'grid',
            gridTemplateColumns: 'repeat(3, minmax(180px, 1fr))',
            alignItems:     'stretch',
            gap:            '0.9rem',
            marginBottom:   '3rem',
            padding:        '1.25rem 1.5rem',
            background:     'var(--bg-surface)',
            borderRadius:   'var(--radius-lg)',
            border:         '0.5px solid var(--border)',
            overflowX:      'auto',
          }}
        >
          {[
            { label: 'Customer demand', name: 'YPARK', subtitle: 'Discovery and booking', color: 'var(--text-heading)' },
            { label: 'Field operations',  name: 'YPARTNER', subtitle: 'Entries, exits, payments', color: 'var(--accent)', featured: true },
            { label: 'Network visibility', name: 'YADMIN', subtitle: 'Revenue, occupancy, compliance', color: 'var(--text-heading)' },
          ].map((item, i) =>
            <div
              key={i}
              style={{
                position: 'relative',
                minWidth: '180px',
                padding: '1rem 1.1rem',
                borderRadius: 'var(--radius-md)',
                border: item.featured ? '1px solid rgba(15,76,187,0.22)' : '1px solid var(--border)',
                background: item.featured ? 'linear-gradient(180deg, rgba(15,76,187,0.08), rgba(15,76,187,0.02))' : 'rgba(255,255,255,0.72)',
              }}
            >
              {i < 2 && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: '-0.75rem',
                    transform: 'translateY(-50%)',
                    color: 'var(--border-strong)',
                    fontSize: '1rem',
                  }}
                >
                  →
                </div>
              )}
              <div
                style={{
                  fontSize:      '0.65rem',
                  color:         'var(--text-muted)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom:  '0.3rem',
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize:      item.featured ? '1.05rem' : '1rem',
                  fontWeight:    700,
                  color:         item.color,
                  letterSpacing: '-0.01em',
                  marginBottom:  '0.2rem',
                }}
              >
                {item.name}
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-body)',
                  lineHeight: 1.55,
                }}
              >
                {item.subtitle}
              </div>
            </div>
          )}
        </div>

        {/* ══════════════════════════════
            3 PRODUCT CARDS
        ══════════════════════════════ */}
        <div
          className="mobile-stack-3"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1.08fr 1fr',
            gap:                 '1.25rem',
          }}
        >
          {products.map((p, i) => (
            <div
              key={p.id}
              ref={(el) => (cardRefs.current[i] = el)}
              className={`reveal delay-${i + 1}`}
              style={{
                background:    p.featured
                  ? 'linear-gradient(180deg, rgba(15,76,187,0.07), rgba(255,255,255,0.98) 28%)'
                  : 'var(--bg-card)',
                border:        p.featured
                  ? '1px solid rgba(15,76,187,0.18)'
                  : '0.5px solid var(--border)',
                borderTop:     p.featured
                  ? '2.5px solid var(--accent)'
                  : '2.5px solid var(--border)',
                borderRadius:  'var(--radius-lg)',
                padding:       '1.75rem',
                display:       'flex',
                flexDirection: 'column',
                gap:           '1.25rem',
                position:      'relative',
                overflow:      'hidden',
                transform:     p.featured ? 'translateY(-8px)' : 'none',
                transition:    'box-shadow 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                cursor:        'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = p.featured
                  ? '0 14px 36px rgba(15,76,187,0.12)'
                  : '0 8px 32px rgba(15,76,187,0.08)'
                if (!p.featured && p.status !== 'live') {
                  e.currentTarget.style.borderTopColor = 'var(--accent)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
                if (!p.featured && p.status !== 'live') {
                  e.currentTarget.style.borderTopColor = 'var(--border)'
                }
              }}
            >
              {/* Faint number watermark */}
              <div
                aria-hidden="true"
                style={{
                  position:      'absolute',
                  bottom:        '-16px',
                  right:         '12px',
                  fontSize:      '80px',
                  fontWeight:    800,
                  color:         'var(--accent)',
                  opacity:       0.04,
                  lineHeight:    1,
                  letterSpacing: '-0.04em',
                  userSelect:    'none',
                  pointerEvents: 'none',
                }}
              >
                {p.id}
              </div>

              {/* Card top row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div
                    style={{
                      fontSize: '0.66rem',
                      fontWeight: 700,
                      color: p.featured ? 'var(--accent)' : 'var(--text-muted)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {p.focus}
                  </div>
                  <div
                    style={{
                      fontSize:      '1.35rem',
                      fontWeight:    800,
                      color:         'var(--text-heading)',
                      letterSpacing: '-0.02em',
                      lineHeight:    1,
                      marginBottom:  '0.3rem',
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontSize:      '0.7rem',
                      fontWeight:    600,
                      color:         'var(--text-muted)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {p.tag}
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: '1px', background: 'var(--border)' }} />

              {/* Description */}
              <p style={{ fontSize: '0.855rem', color: 'var(--text-body)', lineHeight: 1.75 }}>
                {p.desc}
              </p>

              {/* Feature points */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: 0, padding: 0 }}>
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    style={{
                      display:    'flex',
                      alignItems: 'center',
                      gap:        '0.6rem',
                      fontSize:   '0.8rem',
                      color:      'var(--text-body)',
                    }}
                  >
                    <svg
                      width="12" height="12" viewBox="0 0 24 24"
                      fill="none" stroke="var(--accent)"
                      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      style={{ flexShrink: 0 }}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display:       'inline-flex',
                  alignItems:    'center',
                  gap:           '0.4rem',
                  marginTop:     'auto',
                  fontSize:      '0.8rem',
                  fontWeight:    600,
                  color:         'var(--accent)',
                  textDecoration:'none',
                  paddingTop:    '0.75rem',
                  borderTop:     '1px solid var(--border)',
                  transition:    'gap 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.gap = '0.7rem'}
                onMouseLeave={(e) => e.currentTarget.style.gap = '0.4rem'}
              >
                Learn more about {p.name}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

            </div>
          ))}
        </div>

      </div>

      <style>{`
        @keyframes live-pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>

    </section>
  )
}