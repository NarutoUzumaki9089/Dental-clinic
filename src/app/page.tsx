import type { Metadata } from 'next'
import { CLINIC } from '@/content/clinic'
import { GENERAL_FAQS } from '@/content/faq'
import { getBaseUrl } from '@/lib/utils'
import HomeClient from '@/components/home/HomeClient'

export const metadata: Metadata = {
  title: `${CLINIC.name} | Dentist in ${CLINIC.city}`,
  description: CLINIC.subTagline,
  alternates: { canonical: getBaseUrl() },
}

// FAQ schema for Google rich results
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: GENERAL_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient />
    </>
  )
}
