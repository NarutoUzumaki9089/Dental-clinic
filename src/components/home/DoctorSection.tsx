import { CLINIC } from '@/content/clinic'
import FadeUp from '@/components/ui/FadeUp'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'
import Image from 'next/image'

export default function DoctorSection() {
  return (
    <section id="about" className="py-20 lg:py-28" style={{ background: 'var(--cream-dark)' }}>
      <div className="max-w-container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Photo column */}
          <FadeUp className="relative lg:sticky lg:top-24">
            <div className="relative max-w-[400px] mx-auto lg:mx-0">
              <div
                  className="relative w-full overflow-hidden rounded-[32px]"
                  style={{ aspectRatio: '3/4' }}
>
                    <Image
                       src={CLINIC.doctor.image}
                       alt={CLINIC.doctor.name}
                       fill
                       className="object-cover"
               />
</div>

              {/* Credential badge */}
              <div
                className="absolute top-6 -right-4 rounded-2xl px-4 py-3 text-white"
                style={{ background: 'var(--teal)', boxShadow: '0 10px 30px rgba(13,124,124,0.35)' }}
              >
                <div className="text-[22px] font-bold leading-none">MDS</div>
                <div className="text-[10px] mt-1 tracking-widest uppercase font-medium opacity-85">Prostho</div>
              </div>
            </div>
          </FadeUp>

          {/* Content column */}
          <FadeUp delay={0.12}>
            <span className="section-label">Meet Your Dentist</span>
            <div className="divider mt-3 mb-5" />

            <h2
              className="font-serif font-medium tracking-tight leading-[1.08] mb-3"
              style={{ fontSize: 'clamp(28px, 4vw, 50px)', color: 'var(--navy)' }}
            >
              {CLINIC.doctor.name}
            </h2>

            <p className="text-[14px] font-semibold tracking-wide mb-5" style={{ color: 'var(--teal)' }}>
              {CLINIC.doctor.designation}
            </p>

            <p className="text-[15.5px] leading-[1.8] max-w-[460px] mb-8" style={{ color: 'var(--slate)' }}>
              {CLINIC.doctor.bio}
            </p>

            {/* Qualifications */}
            <div className="mb-6">
              <h4 className="text-[12px] tracking-[0.12em] uppercase font-semibold mb-3" style={{ color: 'var(--slate)' }}>
                Qualifications
              </h4>
              <ul className="space-y-2">
                {CLINIC.doctor.qualifications.map((q) => (
                  <li key={q} className="flex items-start gap-3 text-[14px]" style={{ color: 'var(--navy)' }}>
                    <span className="mt-[5px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--teal)' }} />
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key credentials */}
            <div className="grid gap-2.5 mb-7">
              {[
                { label: 'Experience', value: CLINIC.doctor.experience },
                { label: 'Registration No.', value: CLINIC.doctor.registration },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-xl bg-white"
                  style={{ border: '1px solid var(--border)' }}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: 'var(--teal)' }}
                  />
                  <span className="text-[13px] min-w-[120px]" style={{ color: 'var(--slate)' }}>{item.label}</span>
                  <span className="text-[14px] font-semibold" style={{ color: 'var(--navy)' }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* Specialty chips */}
            <div className="flex flex-wrap gap-2">
              {CLINIC.doctor.specialties.map((sp) => (
                <span
                  key={sp}
                  className="text-[12px] font-medium px-3.5 py-2 rounded-lg"
                  style={{ background: 'var(--teal-light)', color: 'var(--teal)', border: '1px solid var(--teal-mid)' }}
                >
                  {sp}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
