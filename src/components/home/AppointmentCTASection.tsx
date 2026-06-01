'use client'
import { CLINIC } from '@/content/clinic'
import FadeUp from '@/components/ui/FadeUp'

interface Props {
  onBooking: () => void
}

export default function AppointmentCTASection({ onBooking }: Props) {
  return (
    <section
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: 'var(--navy)' }}
    >
      {/* Decorative circles */}
      <div
        className="absolute pointer-events-none"
        style={{ left: -120, top: -120, width: 360, height: 360, borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }}
      />
      <div
        className="absolute pointer-events-none"
        style={{ right: -60, bottom: -80, width: 280, height: 280, borderRadius: '50%', background: 'rgba(13,124,124,0.12)' }}
      />

      <div className="max-w-container mx-auto px-6 relative z-10">
        <FadeUp>
          <div className="text-center max-w-[640px] mx-auto">
            <span
              className="text-[11px] tracking-[0.18em] uppercase font-semibold"
              style={{ color: 'var(--teal-mid)' }}
            >
              Ready to Visit?
            </span>

            <h2
              className="font-serif font-medium tracking-tight leading-[1.08] mt-4 mb-5"
              style={{ fontSize: 'clamp(32px, 5.5vw, 60px)', color: 'white' }}
            >
              Your healthier smile begins<br />
              <em className="italic" style={{ color: 'rgba(255,255,255,0.6)' }}>with one appointment</em>
            </h2>

            <p
              className="text-[15px] leading-[1.75] mb-2 max-w-[420px] mx-auto"
              style={{ color: 'rgba(255,255,255,0.55)' }}
            >
              {CLINIC.hours[0].days} · {CLINIC.hours[0].time}
            </p>
            <p
              className="text-[14px] mb-10"
              style={{ color: 'rgba(255,255,255,0.4)' }}
            >
              {CLINIC.address}, {CLINIC.city} – {CLINIC.pincode}
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={onBooking}
                className="inline-flex items-center gap-2 bg-teal-DEFAULT hover:bg-teal-dark
                           text-white font-medium text-[16px] px-8 py-4 rounded-xl
                           transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-DEFAULT/30"
              >
                Book an Appointment
              </button>

              <a
                href={`tel:${CLINIC.phone}`}
                className="inline-flex items-center gap-2 font-medium text-[16px] px-8 py-4 rounded-xl
                           transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1.5px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 10a19.79 19.79 0 01-3.07-8.67A2 2 0 013.31 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                {CLINIC.phone}
              </a>

              <a
                href={`https://wa.me/${CLINIC.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[16px] px-8 py-4 rounded-xl
                           transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'rgba(37,211,102,0.16)', color: '#4ade80', border: '1.5px solid rgba(37,211,102,0.3)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.122.552 4.116 1.517 5.847L0 24l6.335-1.494A11.935 11.935 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.003-1.374l-.361-.213-3.762.887.934-3.656-.235-.375A9.778 9.778 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182c5.421 0 9.818 4.396 9.818 9.818 0 5.421-4.397 9.818-9.818 9.818z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
