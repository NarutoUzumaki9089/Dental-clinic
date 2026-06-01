'use client'
import { useState, type FormEvent } from 'react'
import { SERVICES } from '@/content/services'
import { CLINIC } from '@/content/clinic'
import { getISTTimestamp } from '@/lib/utils'

interface Props {
  onSuccess?: () => void
}

export default function AppointmentForm({ onSuccess }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [form, setForm] = useState({
    name: '', phone: '', email: '', treatment: '', preferred_date: '', message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
  e.preventDefault()
  setStatus('loading')
  setErrorMsg('')

  try {
    const res = await fetch('/api/appointment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, submission_time_ist: getISTTimestamp() }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Request failed')
    setStatus('success')
    onSuccess?.()
  } catch (err: unknown) {
    setStatus('error')
    setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please call us directly.')
  }
}

  if (status === 'success') {
    return (
      <div className="text-center py-10 px-4">
        <div className="w-16 h-16 rounded-full bg-teal-light flex items-center justify-center mx-auto mb-5">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0d7c7c" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h4 className="heading-display text-2xl text-navy mb-3">Request received!</h4>
        <p className="text-[15px] text-slate-500 leading-relaxed mb-6 max-w-sm mx-auto">
          Thank you, <strong>{form.name}</strong>. We will confirm your appointment via WhatsApp or call within a few hours.
        </p>
        <a
          href={`https://wa.me/${CLINIC.whatsapp}`}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-teal-DEFAULT border border-teal-mid rounded-xl px-5 py-3 hover:bg-teal-light transition-colors"
        >
          Chat on WhatsApp →
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid sm:grid-cols-2 gap-4">

        {/* Name */}
        <div className="sm:col-span-1">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name" name="name" type="text" required
            placeholder="Your full name"
            value={form.name} onChange={handleChange}
          />
        </div>

        {/* Phone */}
        <div className="sm:col-span-1">
          <label htmlFor="phone">Mobile Number *</label>
          <input
            id="phone" name="phone" type="tel" required
            placeholder="+91 98765 43210"
            value={form.phone} onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="sm:col-span-1">
          <label htmlFor="email">Email Address <span className="text-slate-400 font-normal">(optional)</span></label>
          <input
            id="email" name="email" type="email"
            placeholder="you@example.com"
            value={form.email} onChange={handleChange}
          />
        </div>

        {/* Treatment */}
        <div className="sm:col-span-1">
          <label htmlFor="treatment">Treatment Required</label>
          <div className="relative">
            <select id="treatment" name="treatment" value={form.treatment} onChange={handleChange}>
              <option value="">Select a treatment</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.title}>{s.title}</option>
              ))}
              <option value="General Checkup">General Checkup</option>
              <option value="Other / Not sure">Other / Not sure</option>
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

        {/* Date */}
        <div className="sm:col-span-2">
          <label htmlFor="preferred_date">Preferred Date</label>
          <input
            id="preferred_date" name="preferred_date" type="date"
            min={new Date().toISOString().split('T')[0]}
            value={form.preferred_date} onChange={handleChange}
          />
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message">Message</label>
          <textarea
            id="message" name="message"
            placeholder="Any specific concerns, symptoms, or questions..."
            value={form.message} onChange={handleChange}
          />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-3 text-[13px] text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-5 w-full flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark
                   text-white font-medium text-[16px] py-4 rounded-xl transition-all duration-200
                   hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-DEFAULT/20
                   disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
      >
        {status === 'loading' ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            Submitting…
          </>
        ) : (
          'Request Appointment →'
        )}
      </button>

      <p className="text-[12px] text-slate-400 text-center mt-3">
        We confirm within a few hours via WhatsApp or call.
      </p>
    </form>
  )
}
