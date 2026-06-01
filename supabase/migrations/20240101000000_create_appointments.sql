-- ─── Appointments Table ───────────────────────────────────────────────────────
-- Run this migration in the Supabase SQL editor:
-- Dashboard → SQL Editor → New Query → paste → Run

CREATE TABLE IF NOT EXISTS public.appointments (
  id                   UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name                 TEXT NOT NULL,
  phone                TEXT NOT NULL,
  email                TEXT,
  treatment            TEXT,
  preferred_date       DATE,
  message              TEXT,
  submission_time_ist  TEXT NOT NULL,
  status               TEXT NOT NULL DEFAULT 'new'
                         CHECK (status IN ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Updated_at trigger ───────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ─── Indexes ──────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS appointments_created_at_idx ON public.appointments (created_at DESC);
CREATE INDEX IF NOT EXISTS appointments_status_idx      ON public.appointments (status);
CREATE INDEX IF NOT EXISTS appointments_phone_idx       ON public.appointments (phone);

-- ─── Row Level Security ───────────────────────────────────────────────────────
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Allow anonymous INSERT (form submissions from website)
CREATE POLICY "Allow public insert" ON public.appointments
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users (clinic staff / admin) can read
CREATE POLICY "Allow authenticated read" ON public.appointments
  FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users can update (change status)
CREATE POLICY "Allow authenticated update" ON public.appointments
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ─── Comments ─────────────────────────────────────────────────────────────────
COMMENT ON TABLE  public.appointments               IS 'Patient appointment requests from website';
COMMENT ON COLUMN public.appointments.status        IS 'Workflow: new → contacted → confirmed → completed';
COMMENT ON COLUMN public.appointments.submission_time_ist IS 'IST timestamp captured client-side at form submission';
