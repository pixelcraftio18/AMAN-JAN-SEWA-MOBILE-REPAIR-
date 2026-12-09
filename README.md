# Aman Jan Sewa — Mobile Repairing & Jan Seva Kendra website

A production-ready, bilingual (English / हिंदी) full-stack website for a mobile repair shop and Jan Seva Kendra / digital citizen service centre in Uttar Pradesh, India.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **PostgreSQL via Drizzle ORM** (works with a Supabase Postgres connection string), **Zod** server-side validation, **Nodemailer** (SMTP) and the **Meta WhatsApp Business Cloud API**.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: identity, service highlights, opening hours, call / WhatsApp, directions, verified customer reviews, service navigation |
| `/about` | About the business |
| `/services/mobile-repairing` | Repair services, brands, starting prices (admin-editable) |
| `/services/jan-seva-kendra` | PAN, Aadhaar-related, income / caste / domicile certificates, voter, passport, printing and more |
| `/documents` | Interactive "Know Your Required Documents" guide with eligibility, checklist, steps, warnings, official links and last-verified date |
| `/links` | Official application links (open in a new tab) |
| `/book` | Mobile repair estimate requests and digital service assistance requests (unique request ID) |
| `/track` | Track a request: Received → Processing → Ready for Collection → Completed, with timestamps |
| `/contact` | WhatsApp, click-to-call, Google Maps, address, hours, contact form |
| `/privacy` | Privacy policy |
| `/admin` | Secure owner dashboard (overview, bookings, enquiries, services & prices, repair pricing, documents & links, reviews, notifications, reports & export, settings) |
| `/admin/login` | Owner login |

A rule-based **chat assistant** (bottom-right) answers questions about hours, prices, document checklists, tracking and official links; with `OPENAI_API_KEY` it falls back to an LLM for other questions.

## Quick start

```bash
npm install
cp .env.example .env          # then edit DATABASE_URL and the admin credentials
npx drizzle-kit push          # create tables in the Postgres database
npx tsx src/db/seed.ts        # idempotent seed: services, prices, brands, official links, document guides, admin account
npm run dev                   # http://localhost:3000
```

Owner dashboard: `/admin/login`. The seed creates the account from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. If `ADMIN_PASSWORD` is not set, a default account `admin@amanjansewa.in` / `Owner@12345` is created and flagged so the dashboard asks you to change it immediately. **Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before deploying.**

Re-running the seed never overwrites your edits (use `SEED_FORCE=1 npx tsx src/db/seed.ts` to restore defaults for services and guides).

## Environment variables

See `.env.example`. Summary:

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | Postgres connection (local, managed, or Supabase) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for production | Owner account created/updated by the seed |
| `COOKIE_SECURE` | recommended in prod | `always` sets the Secure flag on the session cookie when serving over HTTPS |
| `NEXT_PUBLIC_SITE_URL` | optional | Used for links in notification emails |
| `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE_NAME`, `WHATSAPP_TEMPLATE_LANG`, `WHATSAPP_API_VERSION` | optional | WhatsApp Business Cloud API owner notifications (requires an approved template with 4 body parameters) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | optional | Email notifications and daily reports |
| `OWNER_WHATSAPP`, `OWNER_EMAIL` | optional | Default recipients (can be changed in Admin → Settings) |
| `CRON_SECRET` | optional | Protects `GET /api/cron/daily-report?secret=…` |
| `OPENAI_API_KEY`, `OPENAI_MODEL`, `OPENAI_BASE_URL` | optional | LLM fallback for the chat assistant |

### Features that require external configuration

Nothing is simulated. Until a channel is configured, every owner notification is stored as **skipped** with the reason (visible in Admin → Notifications). Once credentials are present, deliveries are real:

* **WhatsApp Business API** — create a WhatsApp Business App in the Meta developer portal, add a template named `owner_alert` (or set `WHATSAPP_TEMPLATE_NAME`) with language matching `WHATSAPP_TEMPLATE_LANG` and four `{{n}}` body parameters, then set the token and phone-number id. Business-initiated messages must use an approved template.
* **Email (SMTP)** — any transactional SMTP provider (SES, SendGrid, Mailgun, Brevo, Gmail app password…). Daily reports use the same transport.
* **Daily report schedule** — call the protected endpoint once a day from your hosting platform's cron, e.g. `0 21 * * * curl -fsS "https://your-domain/api/cron/daily-report?secret=$CRON_SECRET"`. Admins can also send it from the dashboard.
* **AI chat fallback** — optional OpenAI-compatible endpoint; without it the assistant is fully rule-based.

## Security & privacy

* Server actions validate every input with Zod; public forms are rate-limited per client and protected by a honeypot.
* Forms reject Aadhaar numbers, PANs and OTP-like text; the site never asks for Aadhaar numbers, OTPs or document scans.
* Owner passwords are scrypt-hashed; sessions are random tokens stored hashed in the database and sent as `HttpOnly` cookies; login is throttled per client.
* Government portals are linked only as external links (`target=_blank`, `rel=noopener noreferrer`). Document guidance cites official sources and shows a last-verified date; the owner can edit or re-verify it from the dashboard.
* Exports contain no customer names, phone numbers or emails.
* Backups: use your database provider's automated backups (e.g. Supabase daily backups) or `pg_dump $DATABASE_URL > backup.sql` on a schedule.

## Testing

```bash
npm run typecheck        # TypeScript
npm run lint             # ESLint
npm run build            # production build
```

Manual checks:

1. Home page loads in English; the "हिंदी" toggle switches the whole site and persists (cookie).
2. `/book` → choose a brand, issue and date → request ID appears; `/track?code=…` shows *Received*.
3. `/admin/login` → Bookings → change the status to *Processing* → track page shows the timestamped history; a notification row appears (sent/failed/skipped).
4. `/documents?service=pan-new` shows the checklist and official links opening in a new tab.
5. Admin → Settings → change a price or opening hours → the public pages update.

## Replacing the logo

The brand mark is an inline SVG in `src/components/layout/Logo.tsx`. To use the owner's logo image, place it at `public/logo.png` and render `<img src="/logo.png" alt="…" />` inside that component (used in the header, footer and admin shell).

## Database schema

`settings`, `services`, `repair_brands`, `repair_issues`, `bookings`, `booking_events`, `enquiries`, `reviews`, `official_links`, `document_guides`, `notifications`, `daily_reports`, `admin_users`, `sessions`, `chat_logs` — defined in `src/db/schema.ts`.
