import type { Metadata } from 'next'
import { CLINIC } from '@/content/clinic'
import { getBaseUrl } from '@/lib/utils'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: `Contact Us | ${CLINIC.name}`,
  description: `Book a dental appointment at ${CLINIC.name}, ${CLINIC.address}, ${CLINIC.city}. Call ${CLINIC.phone} or WhatsApp us.`,
  alternates: { canonical: `${getBaseUrl()}/contact` },
  openGraph: {
    title: `Contact ${CLINIC.name}`,
    description: `Located at ${CLINIC.address}, ${CLINIC.city}. Open ${CLINIC.hours[0].days}, ${CLINIC.hours[0].time}.`,
    url: `${getBaseUrl()}/contact`,
  },
}

export default function ContactPage() {
  return <ContactClient />
}
