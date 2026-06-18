'use client'

import { useEffect, useRef } from 'react'

const meanings = [
  {
    word:  'প্রথম',
    lang:  'Name origin',
    desc:  'The name begins in Bengali, but the ambition is national. It reflects an Indian point of view for work built across India.',
  },
  {
    word:  'What it means',
    lang:  'What we stand for',
    desc:  'Start from ground reality, build real structure, and work on ignored systems wherever they exist across India.',
  },
]

export default function AboutStrip() {
  const headRef    = useRef(null)
  const cardsRef   = useRef([])
  const quoteRef   = useRef(null)
  const reasonsRef = useRef([])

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

    const all = [
      headRef.current,
      quoteRef.current,
      ...cardsRef.current,
      ...reasonsRef.current,
    ]
    all.forEach((el) => { if (el) observer.observe(el) })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="who-we-are"
      style={{ background: 'var(--bg-surface)' }}
      className="section-pad"
    >
      <div className="section-wrap">

        {/* ── Eyebrow ── */}
        <span className="eyebrow">Who We Are</span>

        {/* ══════════════════════════════════
            MAIN GRID
            Left — brand block + 2 meaning cards
            Right — why we chose it
        ══════════════════════════════════ */}
        <div
          className="mobile-stack-2"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 '3rem',
            alignItems:          'start',
            marginTop:           '0.75rem',
          }}
        >

          {/* ── Left — brand block + meaning cards ── */}
          <div
            ref={headRef}
            className="reveal-left"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
          >
            <div style={{ position: 'relative', paddingTop: '0.25rem' }}>
              <div
                aria-hidden="true"
                style={{
                  position:      'absolute',
                  top:           '-0.9rem',
                  left:          0,
                  fontSize:      'clamp(4rem, 11vw, 7.5rem)',
                  fontWeight:    800,
                  color:         'var(--accent)',
                  opacity:       0.055,
                  lineHeight:    1,
                  letterSpacing: '-0.04em',
                  userSelect:    'none',
                  pointerEvents: 'none',
                  fontFamily:    "'Noto Sans Bengali', var(--font-sans)",
                }}
              >
                প্রথম
              </div>

              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.35rem' }}>
                <h2
                  style={{
                    fontSize:      'clamp(2.3rem, 5.5vw, 3.7rem)',
                    fontWeight:    800,
                    color:         'var(--accent)',
                    letterSpacing: '-0.03em',
                    lineHeight:    1.05,
                    fontFamily:    "'Noto Sans Bengali', var(--font-sans)",
                  }}
                >
                  প্রথম
                </h2>
                <div
                  style={{
                    fontSize:      '0.82rem',
                    fontWeight:    700,
                    color:         'var(--text-heading)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  Prothom
                </div>
                <p
                  style={{
                    maxWidth:  '420px',
                    fontSize:  '0.92rem',
                    color:     'var(--text-body)',
                    lineHeight: 1.75,
                    margin:    '0.35rem 0 0',
                  }}
                >
                  A Bengali-led identity for work that starts from Indian ground reality, not borrowed startup language.
                </p>
              </div>
            </div>

            <div className="mobile-stack-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
            {meanings.map((m, i) => (
              <div
                key={m.word}
                ref={(el) => (cardsRef.current[i] = el)}
                className={`reveal delay-${i + 1}`}
                style={{
                  display:      'flex',
                  flexDirection:'column',
                  gap:          '0.7rem',
                  alignItems:   'flex-start',
                  minHeight:    '100%',
                  padding:      '1.15rem 1.2rem',
                  background:   'var(--bg-card)',
                  border:       '0.5px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  transition:   'border-left-color 0.2s ease, border-left-width 0.2s ease, box-shadow 0.2s ease',
                  cursor:       'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderLeftColor = 'var(--accent)'
                  e.currentTarget.style.borderLeftWidth = '2.5px'
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(15,76,187,0.06)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderLeftColor = 'var(--border)'
                  e.currentTarget.style.borderLeftWidth = '0.5px'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Word */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div
                    style={{
                      fontSize:      '1.25rem',
                      fontWeight:    800,
                      color:         'var(--accent)',
                      letterSpacing: '-0.02em',
                      lineHeight:    1.1,
                      fontFamily:    i === 0
                        ? "'Noto Sans Bengali', var(--font-sans)"
                        : 'var(--font-sans)',
                    }}
                  >
                    {m.word}
                  </div>
                  <div
                    style={{
                      fontSize:      '0.65rem',
                      fontWeight:    600,
                      color:         'var(--text-muted)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginTop:     '0.2rem',
                    }}
                  >
                    {m.lang}
                  </div>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize:   '0.85rem',
                    color:      'var(--text-body)',
                    lineHeight: 1.65,
                    margin:     0,
                  }}
                >
                  {m.desc}
                </p>
              </div>
            ))}
            </div>
          </div>

          {/* ── Right — Why we chose this name ── */}
          <div
            ref={quoteRef}
            className="reveal-right"
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >

            {/* Pull statement */}
            <div>
              <div
                aria-hidden="true"
                style={{
                  fontSize:    '4rem',
                  fontWeight:  800,
                  color:       'var(--accent)',
                  opacity:     0.1,
                  lineHeight:  0.8,
                  marginBottom:'0.25rem',
                  userSelect:  'none',
                }}
              >
                
              </div>
              <blockquote
                style={{
                  borderLeft:  '3px solid var(--accent)',
                  paddingLeft: '1.25rem',
                  margin:      0,
                }}
              >
                <p
                  style={{
                    fontSize:      'clamp(1.05rem, 2vw, 1.25rem)',
                    fontWeight:    600,
                    color:         'var(--text-heading)',
                    lineHeight:    1.6,
                    letterSpacing: '-0.015em',
                  }}
                >
                  Not first to launch. First to understand
                  what is actually failing, and why it stayed
                  that way for so long.
                </p>
              </blockquote>
            </div>

            <div style={{ height: '1px', background: 'var(--border)' }} />

            {/* 3 reasons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                {
                  num:  '01',
                  head: 'The name defines the posture.',
                  body: 'It is a reminder to begin with the problem itself, not the presentation of a solution.',
                },
                {
                  num:  '02',
                  head: 'The language choice is intentional.',
                  body: 'A Bengali word keeps the identity rooted here. The work starts in India, with Indian systems, on Indian terms.',
                },
                {
                  num:  '03',
                  head: 'First does not mean fast.',
                  body: 'It means being early to the truth: early to research, early to field reality, and early to the structure the system actually needs.',
                },
              ].map((r, i) => (
                <div
                  key={r.num}
                  ref={(el) => (reasonsRef.current[i] = el)}
                  className={`reveal delay-${i + 1}`}
                  style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                >
                  <div
                    style={{
                      fontSize:      '0.68rem',
                      fontWeight:    700,
                      color:         'var(--accent)',
                      letterSpacing: '0.06em',
                      marginTop:     '0.2rem',
                      flexShrink:    0,
                      minWidth:      '22px',
                    }}
                  >
                    {r.num}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize:      '0.875rem',
                        fontWeight:    700,
                        color:         'var(--text-heading)',
                        marginBottom:  '0.25rem',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {r.head}
                    </div>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
                      {r.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@700;800&display=swap');
      `}</style>

    </section>
  )
}