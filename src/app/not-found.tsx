'use client'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: 'var(--cream)' }}
    >
      <div
        className="font-serif font-medium mb-4"
        style={{ fontSize: 'clamp(80px, 15vw, 140px)', color: 'var(--teal-light)', lineHeight: 1 }}
      >
        404
      </div>
      <h1 className="font-serif font-medium text-[28px] mb-3" style={{ color: 'var(--navy)' }}>
        Page not found
      </h1>
      <p className="text-[15px] mb-8 max-w-sm" style={{ color: 'var(--slate)' }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-teal-DEFAULT hover:bg-teal-dark text-white font-medium px-7 py-3.5 rounded-xl
                   transition-all duration-200 hover:-translate-y-0.5"
      >
        Back to Home
      </Link>
    </div>
  )
}
