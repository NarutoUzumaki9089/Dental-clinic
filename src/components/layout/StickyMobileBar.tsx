'use client'
import { CLINIC } from '@/content/clinic'

interface Props {
  onBooking: () => void
}

export default function StickyMobileBar({ onBooking }: Props) {
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex gap-3 px-4 pt-3 pb-4"
      style={{
        background: 'white',
        borderTop: '1px solid var(--border)',
        boxShadow: '0 -4px 24px rgba(15,23,42,0.08)',
      }}
    >
      {/* Call */}
      <a
        href={`tel:${CLINIC.phone}`}
        className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-[15px] font-semibold transition-all active:scale-95"
        style={{
          background: 'var(--teal-light)',
          color: 'var(--teal)',
          border: '1.5px solid var(--teal-mid)',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 10a19.79 19.79 0 01-3.07-8.67A2 2 0 013.31 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </svg>
        Call
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${CLINIC.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-[1.5] flex items-center justify-center gap-2 py-4 rounded-2xl text-[15px] font-semibold transition-all active:scale-95"
        style={{
          background: '#dcfce7',
          color: '#16a34a',
          border: '1.5px solid #86efac',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.122.552 4.116 1.517 5.847L0 24l6.335-1.494A11.935 11.935 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.003-1.374l-.361-.213-3.762.887.934-3.656-.235-.375A9.778 9.778 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182c5.421 0 9.818 4.396 9.818 9.818 0 5.421-4.397 9.818-9.818 9.818z" />
        </svg>
        WhatsApp
      </a>

      {/* Book */}
      <button
        onClick={onBooking}
        className="flex-[1.8] flex items-center justify-center py-4 rounded-2xl text-[15px] font-semibold text-white transition-all active:scale-95"
        style={{ background: 'var(--teal)' }}
      >
        Book Now
      </button>
    </div>
  )
}