import type { Metadata } from 'next'
import { CLINIC } from '@/content/clinic'
import { getBaseUrl } from '@/lib/utils'
import ServicesClient from './ServicesClient'

export const metadata: Metadata = {
  title: `Dental Services | ${CLINIC.name}`,
  description: `Dental implants, root canal, orthodontics, teeth whitening, pediatric dentistry, and general dentistry in ${CLINIC.city}. Expert care by ${CLINIC.doctor.name}.`,
  alternates: { canonical: `${getBaseUrl()}/services` },
  openGraph: {
    title: `All Dental Services | ${CLINIC.name}`,
    description: `Comprehensive dental treatments under one roof in ${CLINIC.city}.`,
    url: `${getBaseUrl()}/services`,
  },
}

export default function ServicesPage() {
  return <ServicesClient />
}
