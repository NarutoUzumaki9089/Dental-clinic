# Dr. Meera Sharma Dental Care — Next.js Website

Premium dental clinic website built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **Supabase** for appointment storage.

---

## Project Structure

```
dental-clinic/
├── src/
│   ├── app/
│   │   ├── layout.tsx                  ← Root layout, fonts, SEO, JSON-LD schema
│   │   ├── page.tsx                    ← Home page (server component + FAQPage schema)
│   │   ├── globals.css                 ← Design tokens, base styles
│   │   ├── not-found.tsx               ← 404 page
│   │   ├── sitemap.ts                  ← Auto-generated sitemap
│   │   ├── robots.ts                   ← Robots.txt
│   │   ├── about/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx                ← All services listing
│   │   │   └── [slug]/
│   │   │       ├── page.tsx            ← Static service page (generateStaticParams)
│   │   │       └── ServicePageClient.tsx
│   │   ├── gallery/page.tsx
│   │   ├── contact/page.tsx
│   │   └── api/
│   │       └── appointment/route.ts    ← POST → Supabase
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx                 ← Sticky nav, transparent over hero
│   │   │   ├── Footer.tsx
│   │   │   └── StickyMobileBar.tsx     ← Call / WhatsApp / Book (mobile only)
│   │   ├── home/
│   │   │   ├── HomeClient.tsx          ← Booking state wrapper
│   │   │   ├── Hero.tsx
│   │   │   ├── StatsBar.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── DoctorSection.tsx
│   │   │   ├── WhyUsSection.tsx
│   │   │   ├── GallerySection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── FAQSection.tsx
│   │   │   └── AppointmentCTASection.tsx
│   │   ├── ui/
│   │   │   ├── FadeUp.tsx              ← Framer Motion viewport entrance
│   │   │   ├── SectionHeader.tsx       ← Reusable label + heading block
│   │   │   ├── ImagePlaceholder.tsx    ← Dev placeholder (replace with next/image)
│   │   │   └── AppointmentModal.tsx    ← Bottom sheet on mobile, centred on desktop
│   │   └── forms/
│   │       └── AppointmentForm.tsx     ← Full form → /api/appointment
│   ├── content/                        ← ALL clinic data lives here
│   │   ├── clinic.ts                   ← Branding, contact, doctor, stats
│   │   ├── services.ts                 ← 6 services with full SEO content
│   │   ├── testimonials.ts
│   │   ├── faq.ts
│   │   └── gallery.ts
│   ├── lib/
│   │   ├── supabase.ts                 ← Supabase client + AppointmentRow type
│   │   └── utils.ts                    ← cn(), getISTTimestamp(), getBaseUrl()
│   └── types/
│       └── index.ts                    ← Shared TypeScript interfaces
├── supabase/
│   └── migrations/
│       └── 20240101000000_create_appointments.sql
├── public/
│   └── gallery/                        ← Add real clinic photos here
├── .env.local.example
└── README.md
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
NEXT_PUBLIC_SITE_URL=https://www.yourclinicdomain.com
NEXT_PUBLIC_CLINIC_EMAIL=hello@yourclinicdomain.com
```

Get your Supabase keys at: **https://supabase.com/dashboard** → Your Project → Settings → API

### 3. Set up the Supabase database

1. Open your Supabase project
2. Go to **SQL Editor → New Query**
3. Paste the contents of `supabase/migrations/20240101000000_create_appointments.sql`
4. Click **Run**

This creates the `appointments` table with RLS policies that allow:
- **Anonymous INSERT** (form submissions)
- **Authenticated SELECT/UPDATE** (clinic staff in Supabase dashboard)

### 4. Run development server

```bash
npm run dev
```

Open **http://localhost:3000**

---

## Customising for a New Clinic Client

All clinic-specific content is isolated in `src/content/`. You **never touch components**.

| File | What to change |
|------|---------------|
| `src/content/clinic.ts` | Name, phone, WhatsApp, email, address, doctor details, stats |
| `src/content/services.ts` | Treatment titles, descriptions, pricing, FAQs |
| `src/content/testimonials.ts` | Patient reviews |
| `src/content/faq.ts` | General FAQ answers |
| `src/content/gallery.ts` | Photo file names and labels |
| `tailwind.config.ts` | Accent colour (teal → any brand colour) |
| `src/app/globals.css` | CSS design tokens (`--teal`, `--navy`, `--cream`) |

**Estimated re-brand time: 30–60 minutes.**

---

## Adding Real Photos

1. Add photos to `/public/gallery/` with filenames matching `src/content/gallery.ts`
2. In `src/app/gallery/page.tsx` and `src/components/home/GallerySection.tsx`, replace the `<div className="img-placeholder">` blocks with:

```tsx
import Image from 'next/image'

<Image
  src={item.src}
  alt={item.label}
  fill
  className="object-cover"
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>
```

Similarly in `DoctorSection.tsx` and `Hero.tsx`, replace `<ImagePlaceholder />` with `<Image />`.

---

## Appointment Flow

```
User fills form
  ↓
AppointmentForm.tsx (client)
  ↓  POST /api/appointment
API Route (server) — adds IST timestamp if missing
  ↓
Supabase: appointments table (status = 'new')
  ↓
Clinic staff reviews in Supabase Dashboard
  ↓
Updates status: new → contacted → confirmed → completed
```

---

## SEO Implementation

| Feature | Location |
|---------|----------|
| Metadata API (title, description, OG, Twitter) | `src/app/layout.tsx` |
| LocalBusiness + Dentist JSON-LD | `src/app/layout.tsx` |
| FAQPage JSON-LD | `src/app/page.tsx` |
| MedicalProcedure JSON-LD | `src/app/services/[slug]/page.tsx` |
| Sitemap | `src/app/sitemap.ts` |
| Robots.txt | `src/app/robots.ts` |
| Canonical URLs | All page `generateMetadata` functions |
| Static generation | All service pages via `generateStaticParams` |

---

## Deployment (Vercel)

```bash
# Push to GitHub, then:
vercel --prod

# Set these in Vercel Dashboard → Environment Variables:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_CLINIC_EMAIL
```

---

## Tech Stack

- **Next.js 14** App Router + TypeScript
- **Tailwind CSS** — mobile-first, custom design tokens
- **Framer Motion** — subtle viewport entrance animations
- **Supabase** — appointments database with RLS
- **Google Fonts** — Cormorant Garamond (serif) + Manrope (sans)
