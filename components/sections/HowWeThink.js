'use client'

import { useEffect, useRef } from 'react'

const principles = [
  {
    id:       '01',
    title:    'Start with the people living the problem.',
    sub:      'Before listening to everyone around it.',
    desc:     'The clearest signal comes from the people doing the work, handling the friction, and absorbing the failure. That is where we start.',
    closing:  null,
  },
  {
    id:       '02',
    title:    'Understand why the system stayed broken.',
    sub:      'Before deciding what to build.',
    desc:     'Ignored problems usually survive because an old incentive, workflow, or trust gap keeps them in place. If that stays intact, the product will fail too.',
    closing:  null,
  },
  {
    id:       '03',
    title:    'Design for the least resourced first.',
    sub:      'If it works there, it can work at scale.',
    desc:     'If a system depends on ideal devices, stable connectivity, or trained users from day one, it is already too fragile. We design for the real operating environment first.',
    closing:  'We do not chase speed for optics. We build carefully enough to last.',
  },
]

export default function HowWeThink() {
  const rowRefs  = useRef([])
  const lineRefs = useRef([])

  /* ── IntersectionObserver — row + line ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const row  = entry.target
          const idx  = Number(row.dataset.idx)
          const line = lineRefs.current[idx]

          /* 1. line draws first */
          if (line) {
            setTimeout(() => {
              line.style.transform = 'scaleX(1)'
            }, 0)
          }

          /* 2. row content fades in after line */
          setTimeout(() => {
            row.classList.add('visible')
          }, 180)

          observer.unobserve(row)
        })
      },
      { threshold: 0.2 }
    )

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="how-we-think"
      style={{ background: 'var(--bg-page)' }}
      className="section-pad"
    >
      <div className="section-wrap">

        {/* ── Header ── */}
        <div
          className="mobile-stack-2"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 '3rem',
            alignItems:          'flex-end',
            marginBottom:        '2rem',
            paddingBottom:       '2rem',
          }}
        >
          <div>
            <span className="eyebrow">How We Think</span>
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
              Three operating rules.
              <br />No theatre.
            </h2>
          </div>
          <div>
            <p
              style={{
                fontSize:   '0.95rem',
                color:      'var(--text-body)',
                lineHeight: 1.8,
              }}
            >
              These rules shape how we research, what we build, and what we refuse to fake.
              They keep the work grounded in operating reality, not pitch logic.
            </p>
          </div>
        </div>

        {/* ══════════════════════════════
            PRINCIPLE ROWS
        ══════════════════════════════ */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {principles.map((p, i) => (
            <div key={p.id}>

              {/* Line that draws on scroll */}
              <div
                ref={(el) => (lineRefs.current[i] = el)}
                aria-hidden="true"
                style={{
                  height:          '1px',
                  background:      'var(--accent)',
                  opacity:         0.25,
                  transform:       'scaleX(0)',
                  transformOrigin: 'left center',
                  transition:      'transform 0.55s cubic-bezier(0.16,1,0.3,1)',
                  marginBottom:    0,
                }}
              />

              {/* Row */}
              <div
                ref={(el) => (rowRefs.current[i] = el)}
                data-idx={i}
                className={`reveal mobile-principle-row`}
                style={{
                  display:             'grid',
                  gridTemplateColumns: '120px 1fr 1fr',
                  gap:                 '3rem',
                  alignItems:          'start',
                  padding:             '2.4rem 0',
                }}
              >

                {/* Large faint number */}
                <div style={{ position: 'relative', paddingTop: '4px' }}>
                  {/* Ghost number — decorative */}
                  <div
                    aria-hidden="true"
                    style={{
                      fontSize:      '88px',
                      fontWeight:    800,
                      color:         'var(--accent)',
                      opacity:       0.07,
                      lineHeight:    1,
                      letterSpacing: '-0.04em',
                      userSelect:    'none',
                      pointerEvents: 'none',
                    }}
                  >
                    {p.id}
                  </div>

                  {/* Real small number on top */}
                  {/* <div
                    style={{
                      position:      'absolute',
                      top:           '6px',
                      left:          '2px',
                      fontSize:      '0.7rem',
                      fontWeight:    700,
                      color:         'var(--accent)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {p.id}
                  </div> */}
                </div>

                {/* Title + Sub */}
                <div style={{ paddingTop: '0.5rem' }}>
                  <h3
                    style={{
                      fontSize:      'clamp(1.1rem, 2vw, 1.3rem)',
                      fontWeight:    700,
                      color:         'var(--text-heading)',
                      letterSpacing: '-0.02em',
                      lineHeight:    1.25,
                      marginBottom:  '0.4rem',
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize:      '0.8rem',
                      fontWeight:    600,
                      color:         'var(--accent)',
                      letterSpacing: '0.01em',
                    }}
                  >
                    {p.sub}
                  </p>
                </div>

                {/* Description */}
                <div style={{ paddingTop: '0.5rem' }}>
                  <p
                    style={{
                      fontSize:   '0.9rem',
                      color:      'var(--text-body)',
                      lineHeight: 1.8,
                    }}
                  >
                    {p.desc}
                  </p>

                  {/* Closing line — only on last principle */}
                  {p.closing && (
                    <div
                      className="accent-border-left"
                      style={{ marginTop: '1.5rem' }}
                    >
                      <p
                        style={{
                          fontSize:   '0.875rem',
                          color:      'var(--text-heading)',
                          fontWeight: 600,
                          lineHeight: 1.65,
                          fontStyle:  'italic',
                        }}
                      >
                        {p.closing}
                      </p>
                    </div>
                  )}
                </div>

              </div>

            </div>
          ))}

          {/* Final bottom line */}
          <div
            style={{
              height:     '1px',
              background: 'var(--border)',
            }}
          />
        </div>

      </div>
    </section>
  )
}