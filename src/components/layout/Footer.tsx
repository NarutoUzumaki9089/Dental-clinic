import Link from 'next/link'
import { CLINIC } from '@/content/clinic'
import { SERVICES } from '@/content/services'

export default function Footer() {
  return (
    <footer id="contact" style={{ background: 'var(--navy-deep)', color: 'rgba(255,255,255,0.55)' }} className="pt-16 pb-8">
      <div className="max-w-container mx-auto px-6">

        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-serif text-[20px] font-medium text-white leading-snug mb-3">
              {CLINIC.doctorShort}<br />
              <span className="font-serif font-normal text-[16px]" style={{ color: 'rgba(255,255,255,0.55)' }}>Dental Care</span>
            </div>
            <p className="text-[13px] leading-relaxed max-w-[200px]">
              Serving Pune families with trusted, gentle dental care since {CLINIC.established}.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-5">
              {CLINIC.social.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)' }}
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[12px] tracking-[0.14em] uppercase font-semibold mb-4" style={{ color: 'var(--teal-mid)' }}>
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[13px] transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[12px] tracking-[0.14em] uppercase font-semibold mb-4" style={{ color: 'var(--teal-mid)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Dr. Sharma', href: '/about' },
                { label: 'Services', href: '/services' },
                { label: 'Clinic Gallery', href: '/gallery' },
                { label: 'Contact Us', href: '/contact' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-[13px] transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[12px] tracking-[0.14em] uppercase font-semibold mb-4" style={{ color: 'var(--teal-mid)' }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-2.5 text-[13px] leading-relaxed">
                <span className="shrink-0 mt-0.5">📍</span>
                <span>{CLINIC.address}, {CLINIC.city} – {CLINIC.pincode}</span>
              </li>
              <li>
                <a href={`tel:${CLINIC.phone}`} className="flex gap-2.5 text-[13px] hover:text-white transition-colors">
                  <span>📞</span><span>{CLINIC.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CLINIC.email}`} className="flex gap-2.5 text-[13px] hover:text-white transition-colors">
                  <span>✉️</span><span>{CLINIC.email}</span>
                </a>
              </li>
              <li className="mt-4">
                {CLINIC.hours.map((h) => (
                  <div key={h.days} className="text-[13px] leading-relaxed">
                    <span className="text-white/70">{h.days}:</span> {h.time}
                  </div>
                ))}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px]">
          <span>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</span>
          <span style={{ color: 'rgba(255,255,255,0.35)' }}>
            Reg. No. {CLINIC.doctor.registration} · {CLINIC.city}, {CLINIC.state}
          </span>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ platform }: { platform: string }) {
  if (platform === 'instagram')
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="rgba(255,255,255,0.7)" />
      </svg>
    )
  if (platform === 'facebook')
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9V9h2v8zm4 0h-2V9h2v8z" />
    </svg>
  )
}
