import Link from 'next/link'
import { SERVICES } from '@/content/services'
import FadeUp from '@/components/ui/FadeUp'
import SectionHeader from '@/components/ui/SectionHeader'

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
      <div className="max-w-container mx-auto px-6">
        <SectionHeader
          label="Our Treatments"
          heading={
            <>
              Comprehensive dental care<br />
              <em className="italic" style={{ color: 'var(--slate)' }}>under one roof</em>
            </>
          }
          subheading="From your child's first dental visit to full-mouth rehabilitation — every treatment your family may need."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {SERVICES.map((service, i) => (
            <FadeUp key={service.id} delay={i * 0.07}>
              <Link
                href={`/services/${service.slug}`}
                className="group block card-hover bg-white rounded-[20px] p-7 h-full"
                style={{ border: '1px solid var(--border)' }}
              >
                {/* Icon */}
                <div className="text-[26px] mb-4 leading-none" style={{ color: 'var(--teal)' }}>
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-[17px] font-semibold mb-2.5 leading-snug" style={{ color: 'var(--navy)' }}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[14px] leading-[1.72]" style={{ color: 'var(--slate)' }}>
                  {service.shortDesc}
                </p>

                {/* CTA */}
                <div
                  className="inline-flex items-center gap-1.5 mt-5 text-[13px] font-semibold
                             transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: 'var(--teal)' }}
                >
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[14px] font-medium transition-all duration-200
                         hover:-translate-y-0.5 px-6 py-3 rounded-xl"
              style={{ border: '1.5px solid var(--border)', color: 'var(--navy)' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--teal)'
                ;(e.currentTarget as HTMLElement).style.background = 'var(--teal-light)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                ;(e.currentTarget as HTMLElement).style.background = 'transparent'
              }}
            >
              View all services →
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
