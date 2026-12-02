/*
# Create contact_submissions table (single-tenant, no auth)

1. New Tables
- `contact_submissions`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - visitor's name
  - `phone` (text, not null) - visitor's phone number
  - `email` (text, nullable) - optional email address
  - `message` (text, not null) - enquiry message
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `contact_submissions`.
- Grant INSERT to `anon` and `authenticated` only - visitors submit enquiries without an account; there is no public read need, and the business owner reads submissions through the Supabase dashboard.
- Insert-only policy for `anon` + `authenticated` with a basic row shape check.

No sign-in screen exists in this app, so policies target `anon, authenticated`.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON contact_submissions;

CREATE POLICY "Anyone can submit an enquiry"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (name IS NOT NULL AND phone IS NOT NULL AND message IS NOT NULL);
