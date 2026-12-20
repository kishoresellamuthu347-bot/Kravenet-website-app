-- ============================================================================
-- KraveNet PostgreSQL Schema, Constraints, Indexes, Triggers & RLS Policies
-- Executed in: Supabase Dashboard -> SQL Editor
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.project_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  company_name TEXT,
  email TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  whatsapp_number TEXT,
  client_type TEXT NOT NULL CHECK (
    client_type IN ('Individual', 'Startup', 'Small Business', 'Enterprise')
  ),
  project_name TEXT NOT NULL CHECK (char_length(trim(project_name)) >= 3),
  service_type TEXT NOT NULL CHECK (
    service_type IN (
      'Web Pages',
      'Software Solution',
      'Billing Software',
      'E-Commerce Website',
      'Android Application',
      'iOS Application',
      'Other'
    )
  ),
  project_description TEXT NOT NULL CHECK (char_length(trim(project_description)) >= 20),
  project_requirements TEXT NOT NULL CHECK (char_length(trim(project_requirements)) >= 15),
  estimated_budget TEXT NOT NULL CHECK (
    estimated_budget IN (
      'Below ₹10,000',
      '₹10,000 – ₹25,000',
      '₹25,000 – ₹50,000',
      '₹50,000 – ₹1,00,000',
      'Above ₹1,00,000',
      'Not Decided'
    )
  ),
  expected_deadline DATE,
  additional_information TEXT,
  enquiry_status TEXT NOT NULL DEFAULT 'New' CHECK (
    enquiry_status IN ('New', 'Contacted', 'In Progress', 'Completed', 'Rejected')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_project_enquiries_status
  ON public.project_enquiries (enquiry_status);
CREATE INDEX IF NOT EXISTS idx_project_enquiries_service
  ON public.project_enquiries (service_type);
CREATE INDEX IF NOT EXISTS idx_project_enquiries_client_type
  ON public.project_enquiries (client_type);
CREATE INDEX IF NOT EXISTS idx_project_enquiries_created_at
  ON public.project_enquiries (created_at DESC);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_project_enquiries_updated_at ON public.project_enquiries;
CREATE TRIGGER trg_project_enquiries_updated_at
  BEFORE UPDATE ON public.project_enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.project_enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow authenticated admins to read enquiries" ON public.project_enquiries;
DROP POLICY IF EXISTS "Allow authenticated admins to update enquiries" ON public.project_enquiries;
DROP POLICY IF EXISTS "Allow authenticated admins to delete enquiries" ON public.project_enquiries;

CREATE POLICY "Allow authenticated admins to read enquiries"
  ON public.project_enquiries
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated admins to update enquiries"
  ON public.project_enquiries
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated admins to delete enquiries"
  ON public.project_enquiries
  FOR DELETE
  TO authenticated
  USING (true);

