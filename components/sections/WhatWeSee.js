'use client'

import { useEffect, useRef } from 'react'

const problems = [
  {
    id:    '01',
    title: 'Untracked Revenue',
    desc:  'Revenue leaks daily across fragmented operations. Without a system, owners rarely see the real number in time to act.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id:    '02',
    title: 'Zero Owner Visibility',
    desc:  'Owners rely on calls, registers, and guesswork. By the time the full picture appears, the loss is already behind them.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ),
  },
  {
    id:    '03',
    title: 'No Staff Accountability',
    desc:  'When work changes hands without a trail, accountability disappears with it.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id:    '04',
    title: 'Paper-Based Operations',
    desc:  'Critical operations still depend on registers, memory, and manual reconciliation.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    id:    '05',
    title: 'Time Lost Every Day',
    desc:  'Time disappears in avoidable friction because the system never coordinates what is already available.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id:    '06',
    title: 'No Organized Marketplace',
    desc:  'Supply and demand both exist, but the bridge between them is still missing in real time.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
]

export default function WhatWeSee() {
  const cardRefs   = useRef([])

  /* ── IntersectionObserver for cards ── */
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
      { threshold: 0.15 }
    )

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="what-we-see"
      style={{ background: 'var(--bg-surface)' }}
      className="section-pad"
    >
      <div className="section-wrap">

        {/* ── Header ── */}
        <div style={{ marginBottom: '2rem', maxWidth: '560px' }}>
          <span className="eyebrow">What We See</span>
          <h2
            style={{
              fontSize:      'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight:    800,
              color:         'var(--text-heading)',
              letterSpacing: '-0.025em',
              lineHeight:    1.15,
              marginBottom:  '0.75rem',
            }}
          >
            India runs on systems
            <br />built to leak.
          </h2>
          <p style={{ color: 'var(--text-body)', lineHeight: 1.75, fontSize: '0.95rem' }}>
            Across ignored operations, the same failure repeats:
            low visibility, weak accountability, and no reliable system underneath the work.
          </p>
        </div>

        {/* ══════════════════════════════
            ASYMMETRIC GRID
            Row 1: 2 large cards (60/40)
            Row 2: 3 supporting cards + 1 featured insight
        ══════════════════════════════ */}

        {/* Row 1 — 2 large cards */}
        <div
          className="mobile-stack-2"
          style={{
            display:             'grid',
            gridTemplateColumns: '1.55fr 1fr',
            gap:                 '1rem',
            marginBottom:        '1rem',
          }}
        >
          {problems.slice(0, 2).map((p, i) => (
            <LargeCard
              key={p.id}
              item={p}
              ref={(el) => (cardRefs.current[i] = el)}
              animClass={i === 0 ? 'reveal-left' : 'reveal-right'}
            />
          ))}
        </div>

        {/* Row 2 — 3 supporting cards */}
        <div
          className="mobile-stack-3"
          style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap:                 '1rem',
            marginBottom:        '1rem',
          }}
        >
          {problems.slice(2, 5).map((p, i) => (
            <SmallCard
              key={p.id}
              item={p}
              ref={(el) => (cardRefs.current[i + 2] = el)}
              delayClass={`delay-${i + 1}`}
            />
          ))}
        </div>

        <HighlightCard
          item={problems[5]}
          ref={(el) => (cardRefs.current[5] = el)}
        />

        {/* ── Bottom statement line ── */}
        <div
          style={{
            marginTop:   '3rem',
            paddingTop:  '2rem',
            borderTop:   '1px solid var(--border)',
            display:     'flex',
            alignItems:  'center',
            gap:         '1rem',
          }}
        >
          <div
            style={{
              width:        '32px',
              height:       '2px',
              background:   'var(--accent)',
              flexShrink:   0,
            }}
          />
          <p
            style={{
              fontSize:      '0.875rem',
              color:         'var(--text-muted)',
              fontStyle:     'italic',
              letterSpacing: '0.01em',
            }}
          >
            When systems stay invisible, revenue slips, accountability weakens,
            and scale never becomes dependable.
          </p>
        </div>

      </div>
    </section>
  )
}

/* ══════════════════════════════════════
   LARGE CARD — Row 1
══════════════════════════════════════ */
import { forwardRef } from 'react'

const LargeCard = forwardRef(function LargeCard({ item, animClass }, ref) {
  return (
    <div
      ref={ref}
      className={`card ${animClass}`}
      style={{
        position:   'relative',
        overflow:   'hidden',
        padding:    '2rem',
        minHeight:  '200px',
        display:    'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderLeftColor = 'var(--accent)'
        e.currentTarget.style.borderLeftWidth = '2.5px'
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(15,76,187,0.07)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderLeftColor = 'var(--border)'
        e.currentTarget.style.borderLeftWidth = '0.5px'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Faint large number */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          bottom:        '-20px',
          right:         '16px',
          fontSize:      '96px',
          fontWeight:    800,
          color:         'var(--accent)',
          opacity:       0.05,
          lineHeight:    1,
          letterSpacing: '-0.04em',
          userSelect:    'none',
          pointerEvents: 'none',
          transition:    'opacity 0.3s ease',
        }}
      >
        {item.id}
      </div>

      {/* Icon */}
      <div
        style={{
          width:           '40px',
          height:          '40px',
          borderRadius:    '10px',
          background:      'var(--accent-tint)',
          display:         'flex',
          alignItems:      'center',
          justifyContent:  'center',
          color:           'var(--accent)',
          marginBottom:    '1.25rem',
          flexShrink:      0,
        }}
      >
        {item.icon}
      </div>

      <div>
        <h3
          style={{
            fontSize:      '1.05rem',
            fontWeight:    700,
            color:         'var(--text-heading)',
            marginBottom:  '0.5rem',
            letterSpacing: '-0.01em',
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            fontSize:   '0.875rem',
            color:      'var(--text-body)',
            lineHeight: 1.7,
          }}
        >
          {item.desc}
        </p>
      </div>
    </div>
  )
})

/* ══════════════════════════════════════
   SMALL CARD — Row 2
══════════════════════════════════════ */
const SmallCard = forwardRef(function SmallCard({ item, delayClass }, ref) {
  return (
    <div
      ref={ref}
      className={`card reveal ${delayClass}`}
      style={{
        position:      'relative',
        overflow:      'hidden',
        padding:       '1.5rem',
        display:       'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderLeftColor = 'var(--accent)'
        e.currentTarget.style.borderLeftWidth = '2.5px'
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(15,76,187,0.07)'
        const num = e.currentTarget.querySelector('.card-bg-num')
        if (num) num.style.opacity = '0.1'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderLeftColor = 'var(--border)'
        e.currentTarget.style.borderLeftWidth = '0.5px'
        e.currentTarget.style.boxShadow = 'none'
        const num = e.currentTarget.querySelector('.card-bg-num')
        if (num) num.style.opacity = '0.05'
      }}
    >
      {/* Faint number */}
      <div
        className="card-bg-num"
        aria-hidden="true"
        style={{
          position:      'absolute',
          bottom:        '-16px',
          right:         '10px',
          fontSize:      '72px',
          fontWeight:    800,
          color:         'var(--accent)',
          opacity:       0.05,
          lineHeight:    1,
          letterSpacing: '-0.04em',
          userSelect:    'none',
          pointerEvents: 'none',
          transition:    'opacity 0.3s ease',
        }}
      >
        {item.id}
      </div>

      {/* Icon */}
      <div
        style={{
          width:          '36px',
          height:         '36px',
          borderRadius:   '8px',
          background:     'var(--accent-tint)',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          color:          'var(--accent)',
          marginBottom:   '1rem',
          flexShrink:     0,
        }}
      >
        {item.icon}
      </div>

      <h3
        style={{
          fontSize:      '0.9rem',
          fontWeight:    700,
          color:         'var(--text-heading)',
          marginBottom:  '0.4rem',
          letterSpacing: '-0.01em',
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          fontSize:   '0.8rem',
          color:      'var(--text-body)',
          lineHeight: 1.65,
        }}
      >
        {item.desc}
      </p>
    </div>
  )
})

const HighlightCard = forwardRef(function HighlightCard({ item }, ref) {
  return (
    <div
      ref={ref}
      className="card reveal mobile-highlight-card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '1.5rem 1.75rem',
        display: 'grid',
        gridTemplateColumns: '180px 1fr',
        gap: '1.5rem',
        alignItems: 'center',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-18px',
          right: '16px',
          fontSize: '88px',
          fontWeight: 800,
          color: 'var(--accent)',
          opacity: 0.05,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {item.id}
      </div>

      <div>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: 'var(--text-heading)',
            letterSpacing: '-0.01em',
            lineHeight: 1.25,
            marginBottom: '0.6rem',
          }}
        >
          {item.title}
        </h3>
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            background: 'var(--accent-tint)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent)',
          }}
        >
          {item.icon}
        </div>
      </div>

      <p
        style={{
          fontSize: '0.92rem',
          color: 'var(--text-body)',
          lineHeight: 1.75,
          margin: 0,
          maxWidth: '680px',
        }}
      >
        {item.desc}
      </p>
    </div>
  )
})