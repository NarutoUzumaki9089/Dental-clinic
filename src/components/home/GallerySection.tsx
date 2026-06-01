import Link from 'next/link'
import { GALLERY } from '@/content/gallery'
import FadeUp from '@/components/ui/FadeUp'
import SectionHeader from '@/components/ui/SectionHeader'

export default function GallerySection() {
  // Show first 6 items on home page
  const items = GALLERY.slice(0, 6)

  return (
    <section id="gallery" className="py-20 lg:py-28" style={{ background: 'var(--cream-dark)' }}>
      <div className="max-w-container mx-auto px-6">
        <SectionHeader
          label="Clinic Gallery"
          heading={
            <>
              A space designed<br />
              <em className="italic" style={{ color: 'var(--slate)' }}>to put you at ease</em>
            </>
          }
          subheading="Clean, modern, and welcoming — a clinical environment that never feels clinical."
        />

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {items.map((item, i) => (
            <FadeUp
              key={item.id}
              delay={i * 0.06}
              className={item.span === 2 ? 'col-span-2 lg:col-span-2' : 'col-span-1'}
            >
              <div
                className="relative overflow-hidden rounded-[16px] w-full"
                style={{
                  aspectRatio: item.span === 2 ? '16/9' : '4/5',
                  border: '1px solid var(--border)',
                }}
              >
                {/* When real images exist, replace this div with next/image */}
                <div className="img-placeholder w-full h-full gap-2 flex flex-col">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0d7c7c" strokeWidth="1.3" opacity="0.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span className="text-[12px]" style={{ color: 'var(--slate)' }}>{item.label}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-[14px] font-medium px-6 py-3 rounded-xl transition-all duration-200"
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
              View full gallery →
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
