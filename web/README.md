# OracleBex Web & Affiliate Scaffold

This branch contains a minimal Next.js scaffold and marketing markdown extracted from the repository's documents. It provides a starting point for referral tracking and an affiliate dashboard.

Quickstart

1. Install dependencies:

   cd web
   npm install

2. Set environment variables (create a .env file):

   DATABASE_URL=postgresql://user:pass@host:5432/dbname

3. Generate Prisma client and run migrations:

   npx prisma generate
   npx prisma migrate dev --name init
   node prisma/seed.js

4. Run the dev server:

   npm run dev

Important env vars

- DATABASE_URL: Postgres connection string
- NEXTAUTH_SECRET (if using NextAuth)
- STRIPE_SECRET (if using Stripe)

Deploy

- Host the Next.js app on Vercel and the Postgres DB on Supabase/Neon/PlanetScale. Set environment variables in the Vercel project settings.
