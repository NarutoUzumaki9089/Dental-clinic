import Image from 'next/image'
import Link from 'next/link'
import { CLINIC } from '@/content/clinic'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

interface Props {
  onBooking: () => void
}

export default function Hero({ onBooking }: Props) {
  return (
    <section
      className="hero-gradient noise-overlay relative overflow-hidden"
      style={{ paddingTop: 68, minHeight: '100svh', display: 'flex', alignItems: 'center' }}
    >
      {/* Background decorative circles */}
      <div
        className="absolute pointer-events-none"
        style={{ right: -100, top: -100, width: 480, height: 480, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }}
      />
      <div
        className="absolute pointer-events-none"
        style={{ right: 80, bottom: -130, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }}
      />

      <div className="max-w-container mx-auto px-6 py-16 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Copy ── */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-7 h-[1.5px]" style={{ background: 'var(--teal-mid)' }} />
              <span className="text-[11px] tracking-[0.18em] uppercase font-semibold" style={{ color: 'var(--teal-mid)' }}>
                {CLINIC.city}, {CLINIC.state} · Est. {CLINIC.established}
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-serif font-medium tracking-tight text-white leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(46px, 7vw, 82px)' }}
            >
              Crafting<br />
              <em className="italic" style={{ color: 'rgba(255,255,255,0.78)' }}>Confident</em><br />
              Smiles
            </h1>

            <p
              className="text-[16px] leading-[1.78] mb-9 max-w-[440px]"
              style={{ color: 'rgba(255,255,255,0.68)' }}
            >
              {CLINIC.subTagline}
            </p>

            {/* CTA group */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href={`tel:${CLINIC.phone}`}
                className="inline-flex items-center gap-2 font-medium text-[15px] px-7 py-3.5 rounded-xl
                transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  color: 'white',
                  border: '1.5px solid rgba(255,255,255,0.28)',
                  backdropFilter: 'blur(8px)',
                       }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 10a19.79 19.79 0 01-3.07-8.67A2 2 0 013.31 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call Now
              </a>

              <a
                href={`https://wa.me/${CLINIC.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[15px] px-7 py-3.5 rounded-xl
                           transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'rgba(37,211,102,0.18)', color: 'white', border: '1.5px solid rgba(37,211,102,0.38)' }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.122.552 4.116 1.517 5.847L0 24l6.335-1.494A11.935 11.935 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.003-1.374l-.361-.213-3.762.887.934-3.656-.235-.375A9.778 9.778 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182c5.421 0 9.818 4.396 9.818 9.818 0 5.421-4.397 9.818-9.818 9.818z" />
                </svg>
                WhatsApp
              </a>

              <button
                onClick={onBooking}
                className="inline-flex items-center gap-2 font-medium text-[15px] px-7 py-3.5 rounded-xl
                           transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1.5px solid rgba(255,255,255,0.28)', backdropFilter: 'blur(8px)' }}
              >
                Book Appointment →
              </button>
            </div>

            {/* Trust chips */}
            <div className="flex flex-wrap gap-2">
              {[ 'MDS Qualified',`${CLINIC.doctor.experience} Experience`,  'Painless Procedures',  'Family-Friendly',].map((t) => (
                <span
                  key={t}
                  className="text-[12px] font-medium px-3.5 py-1.5 rounded-full"
                  style={{ border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.65)', background: 'rgba(255,255,255,0.07)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right: Doctor photo ── */}
          <div className="relative hidden lg:block">
            <div
              className="relative w-full max-w-[420px] mx-auto overflow-hidden rounded-[32px]"
              style={{ aspectRatio: '4/5' }}
            >
            <Image
              src={CLINIC.doctor.image}
              alt={CLINIC.doctor.name}
              fill
              priority
              className="object-cover"
            />
</div>

            {/* Floating stat card */}
            <div
              className="absolute -left-8 bottom-10 flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{ background: 'white', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'var(--teal-light)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d7c7c" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <div>
                <div className="text-[18px] font-semibold text-navy leading-none">{CLINIC.stats[1]?.value}</div>
                <div className="text-[12px] mt-1" style={{ color: 'var(--slate)' }}>Happy patients</div>
              </div>
            </div>

            {/* Second chip */}
            <div
              className="absolute -right-4 top-12 rounded-2xl px-4 py-3"
              style={{ background: 'var(--teal)', boxShadow: '0 12px 32px rgba(13,124,124,0.35)' }}
            >
              <div className="text-[20px] font-bold text-white leading-none"> {CLINIC.doctor.experience}</div>
              <div className="text-[11px] mt-1 font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>Years of care</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 56 C360 18 1080 18 1440 56 L1440 56 L0 56Z" fill="#FDFBF7" />
        </svg>
      </div>
    </section>
  )
}
