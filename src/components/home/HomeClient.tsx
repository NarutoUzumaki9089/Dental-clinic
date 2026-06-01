'use client'
import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import StickyMobileBar from '@/components/layout/StickyMobileBar'
import AppointmentModal from '@/components/ui/AppointmentModal'
import Hero from '@/components/home/Hero'
import StatsBar from '@/components/home/StatsBar'
import ServicesSection from '@/components/home/ServicesSection'
import DoctorSection from '@/components/home/DoctorSection'
import WhyUsSection from '@/components/home/WhyUsSection'
import GallerySection from '@/components/home/GallerySection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FAQSection from '@/components/home/FAQSection'
import AppointmentCTASection from '@/components/home/AppointmentCTASection'

export default function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const open = () => setBookingOpen(true)
  const close = () => setBookingOpen(false)

  return (
    <>
      <Nav onBooking={open} transparent />
      <main>
        <Hero onBooking={open} />
        <StatsBar />
        <ServicesSection />
        <DoctorSection />
        <WhyUsSection />
        <GallerySection />
        <TestimonialsSection />
        <FAQSection />
        <AppointmentCTASection onBooking={open} />
      </main>
      <Footer />
      {/* Mobile: extra bottom padding so sticky bar doesn't cover content */}
      <div className="h-20 md:hidden" aria-hidden="true" />
      <StickyMobileBar onBooking={open} />
      <AppointmentModal open={bookingOpen} onClose={close} />
    </>
  )
}
