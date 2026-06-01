import { TESTIMONIALS } from '@/content/testimonials'
import FadeUp from '@/components/ui/FadeUp'
import SectionHeader from '@/components/ui/SectionHeader'

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
      <div className="max-w-container mx-auto px-6">
        <SectionHeader
          label="Patient Stories"
          heading={
            <>
              Words from the<br />
              <em className="italic" style={{ color: 'var(--slate)' }}>families we serve</em>
            </>
          }
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {TESTIMONIALS.map((t, i) => (
            <FadeUp key={t.id} delay={i * 0.07}>
              <div
                className="bg-white rounded-[20px] p-7 h-full flex flex-col card-hover"
                style={{ border: '1px solid var(--border)' }}
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <svg key={si} width="15" height="15" viewBox="0 0 24 24" fill="#f59e0b">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p
                  className="text-[14.5px] leading-[1.76] italic flex-1 mb-6"
                  style={{ color: '#374151' }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Treatment tag */}
                <div className="mb-4">
                  <span
                    className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-lg"
                    style={{ background: 'var(--teal-light)', color: 'var(--teal)' }}
                  >
                    {t.treatment}
                  </span>
                </div>

                {/* Author */}
                <div
                  className="flex items-center gap-3 pt-4"
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[14px] font-semibold shrink-0"
                    style={{ background: 'var(--teal-light)', color: 'var(--teal)' }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold leading-snug" style={{ color: 'var(--navy)' }}>{t.name}</div>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--slate)' }}>{t.location}</div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
