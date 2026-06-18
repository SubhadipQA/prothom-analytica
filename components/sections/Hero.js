'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const heroSignals = [
  'Built for real operations',
  'Research before assumptions',
  'Focused on ignored systems',
]

const visualNotes = [
  { label: 'End users', value: 'Simple access' },
  { label: 'Field teams', value: 'Reliable workflows' },
  { label: 'Operators', value: 'Clear visibility' },
]

export default function Hero() {
  const headlineRef = useRef(null)
  const mapRef      = useRef(null)
  const ctaRef      = useRef(null)
  const eyebrowRef  = useRef(null)

  /* ── On-load animation ── */
  useEffect(() => {
    const elements = [
      { el: eyebrowRef.current,  delay: 0   },
      { el: headlineRef.current, delay: 120 },
      { el: ctaRef.current,      delay: 280 },
      { el: mapRef.current,      delay: 180 },
    ]

    elements.forEach(({ el, delay }) => {
      if (!el) return
      el.style.opacity   = '0'
      el.style.transform = el === mapRef.current
        ? 'translateX(20px)'
        : 'translateY(16px)'

      setTimeout(() => {
        el.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)'
        el.style.opacity    = '1'
        el.style.transform  = 'translate(0)'
      }, delay)
    })
  }, [])

  return (
    <section
      id="hero"
      style={{
        background:    'var(--bg-page)',
        minHeight:     'auto',
        display:       'flex',
        alignItems:    'center',
        paddingTop:    '96px',
        paddingBottom: '2rem',
        overflow:      'hidden',
        position:      'relative',
      }}
    >
      {/* ── Subtle top-left accent dot ── */}
      <div
        aria-hidden="true"
        style={{
          position:     'absolute',
          top:          '18%',
          left:         '-60px',
          width:        '320px',
          height:       '320px',
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(15,76,187,0.05) 0%, transparent 70%)',
          pointerEvents:'none',
        }}
      />

      <div className="section-wrap" style={{ width: '100%' }}>
        <div
          className="hero-grid"
          style={{
            display:       'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            alignItems:    'center',
            gap:           '3rem',
            minHeight:     'auto',
            paddingTop:    '1.25rem',
            paddingBottom: '1rem',
          }}
        >

          {/* ══════════════════════
              LEFT — Text content
          ══════════════════════ */}
          <div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                marginBottom: '1rem',
              }}
            >
              {heroSignals.map((signal) => (
                <span
                  key={signal}
                  style={{
                    padding: '0.4rem 0.75rem',
                    borderRadius: '999px',
                    background: 'var(--accent-tint)',
                    color: 'var(--accent)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                  }}
                >
                  {signal}
                </span>
              ))}
            </div>

            {/* Eyebrow */}
            <div ref={eyebrowRef}>
              <span className="eyebrow">
                Research-first systems for real-world operations
              </span>
            </div>

            {/* Headline */}
            <h1
              ref={headlineRef}
              style={{
                fontSize:      'clamp(2.6rem, 5.5vw, 4.2rem)',
                fontWeight:    800,
                color:         'var(--text-heading)',
                lineHeight:    1.1,
                letterSpacing: '-0.03em',
                marginTop:     '0.35rem',
                marginBottom:  '1.5rem',
              }}
            >
              Organizing what
              <br />
              <span
                style={{
                  position:   'relative',
                  display:    'inline-block',
                  color:      'var(--accent)',
                }}
              >
                India has ignored.
                {/* Underline accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  fill="none"
                  style={{
                    position: 'absolute',
                    bottom:   '-6px',
                    left:     0,
                    width:    '100%',
                    height:   '10px',
                  }}
                >
                  <path
                    d="M2 8 Q75 2 150 7 Q225 12 298 6"
                    stroke="#0F4CBB"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.35"
                  />
                </svg>
              </span>
            </h1>

            {/* Body with left accent border */}
            <div
              className="accent-border-left"
              style={{
                marginBottom: '2rem',
                maxWidth:     '500px',
              }}
            >
              <p
                style={{
                  fontSize:   '1rem',
                  color:      'var(--text-body)',
                  lineHeight: 1.8,
                }}
              >
                We work on fragmented real-world operations where visibility,
                accountability, and coordination still break down every day.
                We study how work actually happens on the ground, then turn
                those insights into systems that are simple to run and built to scale.
              </p>
            </div>

            {/* CTAs */}
            <div
              ref={ctaRef}
              style={{
                display:    'flex',
                gap:        '0.875rem',
                flexWrap:   'wrap',
                alignItems: 'center',
              }}
            >
              <a href="#what-we-build" className="btn-primary">
                See What We Build
                <svg
                  width="14" height="14" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a href="#contact" className="btn-secondary">
                Get in Touch
              </a>
            </div>

            <p
              style={{
                marginTop: '1rem',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
              }}
            >
              Research first. Operational clarity next. Scale only after that.
            </p>

          </div>

          {/* ══════════════════════
              RIGHT — India Map
          ══════════════════════ */}
          <div
            ref={mapRef}
            className="hero-visual"
            style={{
              position:       'relative',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              height:         '100%',
              minHeight:      '420px',
            }}
          >

            <div
              style={{
                position: 'relative',
                width:    '100%',
                maxWidth: '460px',
                padding: '1.5rem',
                borderRadius: '28px',
                background: 'linear-gradient(180deg, rgba(248,249,251,1) 0%, rgba(232,239,254,0.65) 100%)',
                border: '1px solid var(--border)',
                boxShadow: '0 24px 60px rgba(15,76,187,0.08)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.45rem 0.8rem',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid var(--border)',
                  color: 'var(--text-heading)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    boxShadow: '0 0 0 4px rgba(15,76,187,0.12)',
                  }}
                />
                Built for fragmented operational systems
              </div>

              <Image
                src="/indiamap.webp"
                alt="India — where we operate"
                width={420}
                height={520}
                priority
                style={{
                  width:     '100%',
                  height:    'auto',
                  objectFit: 'contain',
                  filter:    'drop-shadow(0 0 40px rgba(15,76,187,0.08))',
                }}
              />

              <div
                className="hero-notes"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.75rem',
                  marginTop: '1rem',
                }}
              >
                {visualNotes.map((note) => (
                  <div
                    key={note.label}
                    style={{
                      padding: '0.85rem 0.9rem',
                      borderRadius: '16px',
                      background: 'rgba(255,255,255,0.92)',
                      border: '1px solid rgba(15,76,187,0.08)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        marginBottom: '0.35rem',
                      }}
                    >
                      {note.label}
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        lineHeight: 1.35,
                        color: 'var(--text-heading)',
                      }}
                    >
                      {note.value}
                    </div>
                  </div>
                ))}
              </div>            
            </div>

          </div>

        </div>
      </div>

      {/* ── Pulse dot keyframe ── */}
      <style>{`
        @keyframes pulse-dot {
          0%, 100% {
            box-shadow: 0 0 0 0px rgba(15,76,187,0.25),
                        0 0 0 4px rgba(15,76,187,0.08);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(15,76,187,0.15),
                        0 0 0 12px rgba(15,76,187,0.04);
          }
        }

        @media (max-width: 768px) {
          #hero .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding-top: 0.5rem !important;
          }

          #hero {
            padding-top: 84px !important;
            padding-bottom: 1.25rem !important;
          }

          #hero .hero-visual {
            min-height: auto !important;
          }

          #hero .hero-notes {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </section>
  )
}