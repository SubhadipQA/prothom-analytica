import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://prothomai.com'),

  title: {
    default: 'Prothom Analytica — Organizing What India Has Ignored',
    template: '%s | Prothom Analytica',
  },

  description:
    'Prothom Analytica is a research-first technology company building organized systems for India\'s most ignored operational problems. Currently building YPark — India\'s organized parking ecosystem.',

  keywords: [
    'Prothom Analytica',
    'YPark',
    'parking management India',
    'organized parking',
    'India tech startup',
    'urban mobility India',
    'research first company India',
    'parking ecosystem India',
  ],

  authors: [{ name: 'Prothom Analytica Pvt. Ltd.' }],
  creator: 'Prothom Analytica Pvt. Ltd.',

  alternates: {
    canonical: 'https://prothomai.com',
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://prothomai.com',
    siteName: 'Prothom Analytica',
    title: 'Prothom Analytica — Organizing What India Has Ignored',
    description:
      'Research-first technology company building organized systems for India\'s most ignored operational problems.',
    images: [
      {
        url: '/india-map.png',
        width: 1200,
        height: 630,
        alt: 'Prothom Analytica',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Prothom Analytica',
    description:
      'Research-first technology company building organized systems for India\'s most ignored operational problems.',
    images: ['/india-map.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        {/* JSON-LD — Organization structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Prothom Analytica India Pvt. Ltd.',
              url: 'https://prothomai.com',
              logo: 'https://prothomai.com/logo-full.png',
              description:
                'Research-first technology company building organized systems for India\'s most ignored operational problems.',
              foundingLocation: {
                '@type': 'Place',
                name: 'India',
              },
              sameAs: [
                'https://www.linkedin.com/company/prothom-analytica',
              ],
            }),
          }}
        />
      </head>
      <body className={manrope.variable}>
        {children}
      </body>
    </html>
  )
}