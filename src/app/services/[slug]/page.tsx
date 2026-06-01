import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SERVICES } from '@/content/services'
import ServicePageClient from './ServicePageClient'
import { getBaseUrl } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = SERVICES.find((s) => s.slug === params.slug)
  if (!service) return {}
  return {
    title: service.metaTitle,
    description: service.metaDesc,
    alternates: { canonical: `${getBaseUrl()}/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDesc,
      url: `${getBaseUrl()}/services/${service.slug}`,
    },
  }
}

export default function ServicePage({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug)
  if (!service) notFound()

  // JSON-LD for this specific service
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.title,
    description: service.fullDesc,
    procedureType: 'https://health-lifesci.schema.org/NoninvasiveProcedure',
    followup: 'Regular dental check-ups recommended',
    howPerformed: service.fullDesc,
    preparation: 'Dental consultation required before treatment',
    status: 'https://health-lifesci.schema.org/ActiveActionStatus',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ServicePageClient service={service} />
    </>
  )
}
