import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import PostHogProvider from '@/components/PostHogProvider'
import CartProvider from '@/components/CartProvider'
import { BRAND, SEO, WHATSAPP } from '@/lib/constants'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: { default: SEO.title, template: `%s | ${BRAND.name}` },
  description: SEO.description,
  keywords: SEO.keywords,
  authors: [{ name: BRAND.name, url: BRAND.url }],
  creator: BRAND.name,
  publisher: BRAND.name,
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website', locale: 'en_PK',
    url: BRAND.url, siteName: BRAND.name,
    title: SEO.title, description: SEO.description,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: `${BRAND.name} — ${BRAND.tagline}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: SEO.description,
    images: ['/og-image.jpg'],
  },
  alternates: { canonical: BRAND.url },
  verification: {
    // Add your Google Search Console code after connecting zalmash.com
    google: 'ADD_GOOGLE_SEARCH_CONSOLE_CODE_HERE',
  },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'OnlineStore',
  name: BRAND.name,
  url: BRAND.url,
  logo: `${BRAND.url}/logo.png`,
  description: SEO.description,
  telephone: BRAND.phone,
  email: BRAND.email,
  address: { '@type': 'PostalAddress', addressCountry: 'PK', addressRegion: 'Punjab' },
  priceRange: 'Rs. 699 – Rs. 4,999',
  openingHours: 'Mo-Sa 10:00-20:00',
  sameAs: [
    'https://www.instagram.com/zalmash',
    'https://www.facebook.com/zalmash',
    'https://www.tiktok.com/@zalmash',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: BRAND.phone,
    contactType: 'customer service',
    availableLanguage: ['English', 'Urdu'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }} />
      </head>
      <body className={inter.className}>
        <PostHogProvider>
          <CartProvider>{children}</CartProvider>
        </PostHogProvider>

        {/* ── Floating WhatsApp CTA — visible on every page ── */}
        <a
          href={WHATSAPP.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="wa-float"
          style={{
            position: 'fixed', bottom: '24px', right: '24px', zIndex: 999,
            width: '56px', height: '56px', borderRadius: '50%',
            background: '#25D366', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '28px', textDecoration: 'none', transition: 'transform 0.2s',
          }}
        >
          <i className="ti ti-brand-whatsapp" />
        </a>
      </body>
    </html>
  )
}
