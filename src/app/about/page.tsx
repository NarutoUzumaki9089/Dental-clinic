import type { Metadata } from 'next'
import { CLINIC } from '@/content/clinic'
import { getBaseUrl } from '@/lib/utils'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: `About ${CLINIC.doctor.name} | ${CLINIC.name}`,
  description: `Meet ${CLINIC.doctor.name}, ${CLINIC.doctor.designation}. ${CLINIC.doctor.experience} of experience in dental care in ${CLINIC.city}.`,
  alternates: { canonical: `${getBaseUrl()}/about` },
  openGraph: {
    title: `About ${CLINIC.doctor.name}`,
    description: CLINIC.doctor.bio,
    url: `${getBaseUrl()}/about`,
  },
}

export default function AboutPage() {
  return <AboutClient />
}
