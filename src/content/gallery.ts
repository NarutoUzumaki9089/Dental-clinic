import type { GalleryItem } from '@/types'

// Replace `src` values with real filenames after placing photos in /public/gallery/
export const GALLERY: GalleryItem[] = [
  { id: '1', label: 'Treatment Room', src: '/gallery/treatmentroom-1.jpg', span: 2 },
  { id: '2', label: 'Treatment Room', src: '/gallery/treatmentroom-2.jpg', span: 1 },
  { id: '3', label: 'Report Analysis', src: '/gallery/report-checking.jpg', span: 1 },
  { id: '4', label: 'Patient Interaction', src: '/gallery/patient-interaction.jpg', span: 1 },
  { id: '5', label: 'Treatment', src: '/gallery/treatment.jpg', span: 2 },
]
