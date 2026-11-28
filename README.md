# Registra — Online Course Registration System

A university academic portal written in Next.js, TypeScript, React, Tailwind CSS, Drizzle ORM, and Neon PostgreSQL. Student course selection uses server-side checks and transactional capacity enforcement; academic advisers can approve or reject assigned students' submitted registrations.

## Current features

- Responsive landing page, student registration, and sign-in
- Student dashboard, course browser, draft selection, credit-unit tracking, prerequisites, schedules and conflict validation
- Transactional submissions with row locks on offering seats and registration records
- Academic adviser approval / rejection with reasons and audit logs
- Lecturer assigned-course enrolment lists
- Administrator overview, academic programme view, announcements, recent audit records
- Downloadable PDF registration slip (approved student registrations only)
- Historical registration lists, session cookies, password hashing, and role-based authorization

## Important limitations

Email verification and password reset require integration with a verified email provider. Administrative account/role editing and course catalogue CRUD interfaces are not yet included (manage via authorized database migration or a dedicated admin API). Full end-to-end and concurrent load testing have not been executed. This is a substantial project foundation, **not a claim of production-ready security certification**.

## Local setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and configure `DATABASE_URL` to a dedicated PostgreSQL database.
3. Apply the SQL in `db/migrations/0000_initial.sql` (`psql "$DATABASE_URL" -f db/migrations/0000_initial.sql`) or use `npm run db:migrate` after generating Drizzle migration metadata.
4. Run `npm run db:seed` to insert fictional academic data (no demo logins unless `SEED_DEMO_ACCOUNTS=true`).
5. `npm run dev`, then open http://localhost:3000.

## Testing

`npm run typecheck`, `npm run lint`, `npm test`, `npm run build`. CI configuration is provided but must run from GitHub with dependencies and a test database. Never point test migrations at production.

## Security notes

- Avoid sharing database URLs or session secrets publicly.
- Registration permissions and mutations are verified server-side.
- Login throttling in this foundation is per-instance; replace with a shared rate limiter (Redis/KV) for production-scale deployment.
- Staff roles must be provisioned by trusted administrators; public signup creates students only.
- Keep preview deployment access restricted until operational verification.
