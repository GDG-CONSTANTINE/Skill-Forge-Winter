# Build with AI Constantine 2026

A mobile-first workshop registration platform for **Build with AI** by **GDG Constantine**.

## What this app includes

- Build with AI-focused branding, copy, and event structure
- Workshop explorer with track/level filters and search
- Live seat availability with per-workshop capacities
- Workshop detail dialog with agenda, outcomes, and prerequisites
- Registration form with validation and MongoDB-backed persistence
- Confirmation email flow with Discord community invite
- Responsive layouts with distinct mobile and desktop experiences

## Tech stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- Zustand (state)
- React Query (mutations)
- MongoDB
- Nodemailer

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create `.env.local`:

```bash
MONGODB_URI=your_mongodb_connection_string
SMTP_USER=your_smtp_email
SMTP_PASS=your_smtp_app_password
NEXT_PUBLIC_DISCORD_INVITE=https://discord.gg/your-invite
```

Notes:

- If `MONGODB_URI` is missing, workshop counts run in preview mode (empty counts).
- Registration `POST /api/register` returns `503` until MongoDB is configured.
- If SMTP variables are missing, registrations still work but email delivery is skipped.

## Production checks

```bash
npm run lint
npm run build
```
