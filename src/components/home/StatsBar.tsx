import { CLINIC } from '@/content/clinic'
import FadeUp from '@/components/ui/FadeUp'

export default function StatsBar() {
  return (
    <section style={{ background: 'var(--cream)', borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {CLINIC.stats.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.07}>
              <div
                className="py-8 px-5 text-center"
                style={{
                  borderRight: i < CLINIC.stats.length - 1 ? '1px solid var(--border)' : 'none',
                  borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
                }}
              >
                <div
                  className="font-serif font-medium leading-none mb-1.5"
                  style={{ fontSize: 'clamp(32px, 5vw, 46px)', color: 'var(--navy)' }}
                >
                  {stat.value}
                </div>
                <div className="text-[12px] font-medium tracking-wide" style={{ color: 'var(--slate)' }}>
                  {stat.label}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
