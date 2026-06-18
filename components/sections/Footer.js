'use client'

import Image from 'next/image'

const companyLinks = [
  { label: 'Who We Are',   href: '#who-we-are' },
  { label: 'What We See',  href: '#what-we-see' },
  { label: 'How We Think', href: '#how-we-think' },
  { label: 'Ecosystem',    href: '#what-we-build' },
  { label: 'Contact',      href: '#contact' },
]

const yparkLinks = [
  { label: 'Visit YPark',       href: 'https://ypark.in',              external: true },
  { label: 'Terms of Service',  href: 'https://ypark.in/terms',        external: true },
  { label: 'Privacy Policy',    href: 'https://ypark.in/privacy',      external: true },
  { label: 'Refund Policy',     href: 'https://ypark.in/refund',       external: true },
]

const contactLinks = [
  { label: 'Email', value: 'sales@prothomai.com', href: 'mailto:sales@prothomai.com' },
  { label: 'Phone', value: '+91 92424 04198', href: 'tel:+919242404198' },
]

function FooterCol({ heading, links }) {
  return (
    <div>
      <div
        style={{
          fontSize:      '0.68rem',
          fontWeight:    800,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color:         'rgba(255,255,255,0.96)',
          marginBottom:  '1.1rem',
          textShadow:    '0 0 18px rgba(255,255,255,0.12)',
        }}
      >
        {heading}
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.82)' }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: 'var(--footer-bg)', color: '#fff' }}>
      <div className="section-wrap" style={{ paddingTop: '3.5rem', paddingBottom: '2rem' }}>

        {/* ── Main row: logo-left, columns-right ── */}
        <div
          className="mobile-footer-columns"
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr auto',
            gap:                 '4rem',
            alignItems:          'start',
            paddingBottom:       '2.5rem',
          }}
        >
          {/* Left — logo + tagline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: '320px' }}>
            <Image
              src="/logo-full.png"
              alt="Prothom Analytica"
              width={152}
              height={38}
              style={{ objectFit: 'contain', objectPosition: 'left', filter: 'brightness(0) invert(1)' }}
            />
            <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.62)', lineHeight: 1.75, margin: 0 }}>
              Research-first systems for parking, mobility,
              and ignored operational infrastructure in India.
            </p>
          </div>

          {/* Right — link columns */}
          <div className="mobile-footer-columns" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 160px)', gap: '3rem' }}>
            <FooterCol heading="Explore" links={companyLinks} />
            <FooterCol heading="YPark"   links={yparkLinks}   />
            <FooterCol
              heading="Contact"
              links={contactLinks.map((item) => ({
                label: item.value,
                href: item.href,
              }))}
            />
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

        {/* ── Bottom bar ── */}
        <div
          style={{
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            flexWrap:       'wrap',
            gap:            '0.5rem',
            paddingTop:     '1.25rem',
          }}
        >
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
            © {year} Prothom Analytica India. All rights reserved.
          </p>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.82)', margin: 0 }}>
            Built in India for real-world systems.
          </p>
        </div>

      </div>
    </footer>
  )
}
