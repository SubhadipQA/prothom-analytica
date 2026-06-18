'use client'

import { useState, useRef, useEffect } from 'react'

const contactDetails = [
  {
    label: 'Email',
    value: 'sales@prothomai.com',
    href:  'mailto:sales@prothomai.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 92424 04198',
    href:  'tel:+919242404198',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z" />
      </svg>
    ),
  },
  {
    label: 'Address',
    value: 'Kolkata, West Bengal, India',
    href:  'https://maps.google.com/?q=Kolkata,West+Bengal,India',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'Prothom Analytica',
    href:  'https://www.linkedin.com/in/prothom-ai-3432b6408/?isSelfProfile=true',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
]

const INIT = { name: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const [form,    setForm]    = useState(INIT)
  const [status,  setStatus]  = useState('idle') // idle | loading | success | error
  const [errMsg,  setErrMsg]  = useState('')
  const leftRef  = useRef(null)
  const rightRef = useRef(null)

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
      { threshold: 0.1 }
    )
    ;[leftRef, rightRef].forEach(({ current }) => {
      if (current) observer.observe(current)
    })
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrMsg('')

    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })
      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setForm(INIT)
      } else {
        setStatus('error')
        setErrMsg(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setErrMsg('Network error. Please try again.')
    }
  }

  return (
    <section
      id="contact"
      style={{ background: 'var(--bg-surface)' }}
      className="section-pad"
    >
      <div className="section-wrap">

        {/* ── Header ── */}
        <div style={{ marginBottom: '2rem' }}>
          <span className="eyebrow">Get in Touch</span>
          <h2
            style={{
              fontSize:      'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight:    800,
              color:         'var(--text-heading)',
              letterSpacing: '-0.025em',
              lineHeight:    1.15,
              marginTop:     '0.25rem',
              maxWidth:      '480px',
            }}
          >
            Tell us what you are
            <br />trying to fix.
          </h2>
        </div>

        {/* ══════════════════════════════
            MAIN GRID — Left info + Right form
        ══════════════════════════════ */}
        <div
          className="mobile-stack-2"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1.4fr',
            gap:                 '3.5rem',
            alignItems:          'start',
          }}
        >

          {/* ── Left — contact details ── */}
          <div
            ref={leftRef}
            className="reveal-left"
            style={{ display: 'flex', flexDirection: 'column', gap: '0' }}
          >

            <p
              style={{
                fontSize:     '0.9rem',
                color:        'var(--text-body)',
                lineHeight:   1.8,
                marginBottom: '2rem',
              }}
            >
              If you run parking operations, manage public or private sites,
              explore urban mobility problems, or want to work with us on
              real operational systems, write to us. We read every serious message.
            </p>

            {/* Contact detail rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {contactDetails.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{
                    display:       'flex',
                    alignItems:    'flex-start',
                    gap:           '1rem',
                    padding:       '1.1rem 0',
                    borderBottom:  i < contactDetails.length - 1 ? '1px solid var(--border)' : 'none',
                    textDecoration:'none',
                    transition:    'padding-left 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.paddingLeft = '0.5rem'}
                  onMouseLeave={(e) => e.currentTarget.style.paddingLeft = '0'}
                >
                  {/* Icon box */}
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
                      flexShrink:     0,
                      marginTop:      '1px',
                    }}
                  >
                    {item.icon}
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize:      '0.68rem',
                        fontWeight:    700,
                        color:         'var(--text-muted)',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        marginBottom:  '0.2rem',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize:   '0.9rem',
                        fontWeight: 500,
                        color:      'var(--text-heading)',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Response time note */}
            <div
              style={{
                marginTop:    '2rem',
                padding:      '1rem 1.25rem',
                background:   'var(--accent-tint)',
                borderRadius: 'var(--radius-md)',
                border:       '1px solid var(--accent-border)',
                display:      'flex',
                gap:          '0.75rem',
                alignItems:   'flex-start',
              }}
            >
              <div
                style={{
                  width:        '8px',
                  height:       '8px',
                  borderRadius: '50%',
                  background:   '#22C55E',
                  flexShrink:   0,
                  marginTop:    '4px',
                  boxShadow:    '0 0 0 3px rgba(34,197,94,0.2)',
                }}
              />
              <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 500, lineHeight: 1.6 }}>
                We usually reply within <strong>1-2 business days.</strong>
                <br />Kolkata, India. IST (UTC +5:30).
              </p>
            </div>

          </div>

          {/* ── Right — Form ── */}
          <div ref={rightRef} className="reveal-right">
            <form
              onSubmit={handleSubmit}
              style={{
                background:   'var(--bg-card)',
                border:       '0.5px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding:      '2rem',
                display:      'flex',
                flexDirection:'column',
                gap:          '1.25rem',
              }}
            >

              {/* Row — Name + Email */}
              <div className="mobile-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Name <span style={{ color: 'var(--accent)' }}>*</span></label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="input-field"
                    style={{ marginTop: '0.4rem' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email <span style={{ color: 'var(--accent)' }}>*</span></label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="input-field"
                    style={{ marginTop: '0.4rem' }}
                  />
                </div>
              </div>

              {/* Row — Phone + Subject */}
              <div className="mobile-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Phone <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className="input-field"
                    style={{ marginTop: '0.4rem' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className="input-field"
                    style={{ marginTop: '0.4rem' }}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label style={labelStyle}>Message <span style={{ color: 'var(--accent)' }}>*</span></label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what you have in mind..."
                  required
                  rows={5}
                  className="input-field"
                  style={{ marginTop: '0.4rem', resize: 'vertical', minHeight: '120px' }}
                />
              </div>

              {/* Error message */}
              {status === 'error' && (
                <div
                  style={{
                    padding:      '0.75rem 1rem',
                    background:   'rgba(239,68,68,0.08)',
                    border:       '1px solid rgba(239,68,68,0.2)',
                    borderRadius: 'var(--radius-md)',
                    fontSize:     '0.825rem',
                    color:        '#DC2626',
                  }}
                >
                  {errMsg}
                </div>
              )}

              {/* Success message */}
              {status === 'success' && (
                <div
                  style={{
                    padding:      '0.75rem 1rem',
                    background:   'rgba(34,197,94,0.08)',
                    border:       '1px solid rgba(34,197,94,0.2)',
                    borderRadius: 'var(--radius-md)',
                    fontSize:     '0.825rem',
                    color:        '#16A34A',
                    fontWeight:   500,
                  }}
                >
                  ✓ Message received. We will get back to you within 1–2 business days.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="btn-primary"
                style={{
                  justifyContent: 'center',
                  width:          '100%',
                  padding:        '0.875rem',
                  fontSize:       '0.9rem',
                  opacity:        status === 'loading' ? 0.7 : 1,
                  cursor:         status === 'loading' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'loading' ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round"
                      style={{ animation: 'spin 0.8s linear infinite' }}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Sending...
                  </>
                ) : status === 'success' ? (
                  '✓ Message Sent'
                ) : (
                  <>
                    Send Message
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>

              {/* Fine print */}
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.5 }}>
                Your message is stored securely and only used to respond to you.
              </p>

            </form>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

    </section>
  )
}

const labelStyle = {
  display:       'block',
  fontSize:      '0.75rem',
  fontWeight:    600,
  color:         'var(--text-heading)',
  letterSpacing: '0.02em',
}