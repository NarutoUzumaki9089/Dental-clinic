import type { Clinic } from '@/types'

export const CLINIC: Clinic = {
  name: 'Dr. Meera Sharma Dental Care',
  doctorShort: 'Dr. Meera Sharma',
  tagline: 'Crafting Confident Smiles',
  subTagline:
    'A thoughtfully designed dental practice where gentle expertise meets modern precision — serving families across Pune since 2008.',
  phone: '+91 98000 00000',
  whatsapp: '919800000000',
  email: 'hello@meerasharma.dental',
  address: '302, Sunshine Tower, Koregaon Park',
  city: 'Pune',
  state: 'Maharashtra',
  pincode: '411001',
  lat: '18.5362',
  lng: '73.8940',
  established: 2008,
  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  social: [
    { platform: 'instagram', url: 'https://instagram.com/' },
    { platform: 'facebook', url: 'https://facebook.com/' },
    { platform: 'google', url: 'https://g.page/' },
  ],
  doctor: {
    name: 'Dr. Meera Sharma',
    image: '/Doctor.jpg',
    designation: 'BDS, MDS (Prosthodontics)',
    experience: '10+ Years',
    registration: 'MH-DCI-2008-04712',
    bio: 'Dr. Meera Sharma completed her MDS in Prosthodontics from AFMC, Pune, and has dedicated over sixteen years to restoring smiles with a philosophy rooted in patience, precision, and empathy. She believes every patient deserves unhurried, attentive care — and that a healthy smile is one of the most powerful gifts a person can carry.',
    specialties: ['Implantology', 'Full-Mouth Rehabilitation', 'Cosmetic Dentistry'],
    qualifications: [
      'BDS – Pune University (2006)',
      'MDS Prosthodontics – AFMC Pune (2009)',
      'Certificate in Implantology – ICOI (2012)',
      'Advanced Smile Design – USID Mumbai (2016)',
    ],
  },
  stats: [
    { value: '10+', label: 'Years of Practice' },
    { value: '1,200+', label: 'Patients Treated' },
    { value: '98%', label: 'Patient Satisfaction' },
    { value: '3', label: 'Specialist Dentists' },
  ],
}
