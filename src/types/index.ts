export interface Service {
  id: string
  slug: string
  title: string
  shortDesc: string
  fullDesc: string
  icon: string
  duration: string
  price: string
  faqs: { q: string; a: string }[]
  benefits: string[]
  metaTitle: string
  metaDesc: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  text: string
  rating: number
  treatment: string
  date: string
}

export interface GalleryItem {
  id: string
  label: string
  src: string          // path inside /public/gallery/ — replace with real filenames
  span: 1 | 2
}

export interface FAQ {
  q: string
  a: string
}

export interface Clinic {
  name: string
  doctorShort: string
  tagline: string
  subTagline: string
  phone: string
  whatsapp: string
  email: string
  address: string
  city: string
  state: string
  pincode: string
  lat: string
  lng: string
  hours: { days: string; time: string }[]
  social: { platform: string; url: string }[]
  established: number
  doctor: {
    name: string
    image: string
    designation: string
    experience: string
    registration: string
    bio: string
    specialties: string[]
    qualifications: string[]
  }
  stats: { value: string; label: string }[]
}

export interface AppointmentFormData {
  name: string
  phone: string
  email: string
  treatment: string
  preferred_date: string
  message: string
  submission_time_ist: string
}
