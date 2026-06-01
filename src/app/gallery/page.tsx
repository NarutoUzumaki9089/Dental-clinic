import type { Metadata } from 'next'
import { CLINIC } from '@/content/clinic'
import { getBaseUrl } from '@/lib/utils'
import GalleryClient from './GalleryClient'

export const metadata: Metadata = {
  title: `Clinic Gallery | ${CLINIC.name}`,
  description: `Photos of ${CLINIC.name} — reception, treatment rooms, sterilisation suite, and more. Modern dental clinic in Koregaon Park, ${CLINIC.city}.`,
  alternates: { canonical: `${getBaseUrl()}/gallery` },
}

export default function GalleryPage() {
  return <GalleryClient />
}
