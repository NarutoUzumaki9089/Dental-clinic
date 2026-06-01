import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'
import { CLINIC } from '@/content/clinic'
import { SERVICES } from '@/content/services'
import { getBaseUrl } from '@/lib/utils'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
})

const baseUrl = getBaseUrl()

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${CLINIC.name} | Dentist in ${CLINIC.city}`,
    template: `%s | ${CLINIC.name}`,
  },
  description: CLINIC.subTagline,
  keywords: [
    `dentist in ${CLINIC.city}`,
    `dental clinic ${CLINIC.city}`,
    `${CLINIC.doctor.name}`,
    'root canal treatment pune',
    'dental implants pune',
    'teeth whitening pune',
    'orthodontist pune',
    'pediatric dentist pune',
    'best dentist koregaon park',
  ],
  authors: [{ name: CLINIC.doctor.name }],
  creator: CLINIC.doctor.name,
  publisher: CLINIC.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: baseUrl,
    siteName: CLINIC.name,
    title: `${CLINIC.name} | Expert Dental Care in ${CLINIC.city}`,
    description: CLINIC.subTagline,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: CLINIC.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CLINIC.name} | Expert Dental Care in ${CLINIC.city}`,
    description: CLINIC.subTagline,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: baseUrl,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1 },
  },
}

// ── Structured Data ────────────────────────────────────────────────────────
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['Dentist', 'LocalBusiness'],
  name: CLINIC.name,
  image: `${baseUrl}/og-image.jpg`,
  '@id': baseUrl,
  url: baseUrl,
  telephone: CLINIC.phone,
  email: CLINIC.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CLINIC.address,
    addressLocality: CLINIC.city,
    addressRegion: CLINIC.state,
    postalCode: CLINIC.pincode,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: CLINIC.lat,
    longitude: CLINIC.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  sameAs: CLINIC.social.map((s) => s.url),
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, Credit Card, Debit Card, UPI',
  medicalSpecialty: [
    'Prosthodontics','Endodontics','Orthodontics','Periodontics','Pediatric Dentistry',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Dental Services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'MedicalProcedure',
        name: s.title,
        description: s.shortDesc,
      },
    })),
  },
  employee: {
    '@type': 'Physician',
    name: CLINIC.doctor.name,
    description: CLINIC.doctor.bio,
    medicalSpecialty: CLINIC.doctor.specialties,
  },
  foundingDate: String(CLINIC.established),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="font-sans antialiased bg-cream text-navy">{children}</body>
    </html>
  )
}
