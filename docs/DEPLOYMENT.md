# ImpactCore Deployment & Client Duplication Guide

Developed by **Olivier De Pro Digital Marketing Agency**.

ImpactCore separates organisation branding, contact details, navigation, SEO metadata, and programme content from application code so you can deploy an independent instance for each nonprofit, CBO, or foundation.

## Live Preview Backend Note
This AI Studio workspace uses **Firebase Firestore + Google Authentication** with hardened security rules (`firestore.rules`) because the project's Cloud SQL quota was reached. For independent client deployments on **Supabase + Cloudflare Pages + GitHub**, use the included migration and environment configuration below.

## 1. Duplicate for a New Client
1. Fork or clone this repository into a dedicated client GitHub repository.
2. Create an independent database project (either a new Firebase project or a new Supabase project).
3. Never share credentials, buckets, or databases across client organisations.

## 2. Supabase Database Setup (Standalone Client Deployments)
1. Create a free-tier project at Supabase.
2. Open **SQL Editor** and run `supabase/migrations/0001_impactcore_schema.sql`.
3. Confirm Row Level Security (RLS) is enabled across all tables.
4. Create the initial administrator user in **Authentication**, then insert their `user_id` into `public.user_roles` with `role = 'admin'`.
5. Configure Storage buckets (public `site-media` for non-sensitive images, private `governance-docs` or `safeguarding-attachments` with admin-only policies).

## 3. Environment Variables
Copy `.env.example` to `.env.local` (or configure secrets in Cloudflare Pages / hosting provider):
- `VITE_SUPABASE_URL` — Client project URL (for Supabase-mode deployments)
- `VITE_SUPABASE_ANON_KEY` — Public anon key protected by RLS
- `APP_URL` — Deployed public domain (used for sitemap/canonical links)
- Payment gateway secrets (M-PESA Daraja / PayPal REST) must remain **server-side only** inside serverless/Edge Functions and never prefixed with `VITE_`.

## 4. Cloudflare Pages Deployment
1. Connect the client's GitHub repository to **Cloudflare Pages**.
2. Build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. `public/_redirects` is preconfigured (`/* /index.html 200`) for clean React Router SPA URLs.
4. Update `public/sitemap.xml` and `public/robots.txt` with the client's live domain before going live.

## 5. Pre-Launch Security & Content Checklist
- Replace all Horizon Community Initiative `[Demo]` / `(Fictional)` content inside `/admin`.
- Enter verified registration numbers, physical address, and privacy/safeguarding PDFs.
- Keep `paymentsEnabled` unchecked until live payment webhooks and receipts are tested in sandbox and production.
- Review `firestore.rules` (or Supabase RLS policies) before granting external Editor or Viewer access.
