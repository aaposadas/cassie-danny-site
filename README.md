# Danny and Cassie Posadas

A Next.js website for Danny and Cassie Posadas, Chi Alpha missionaries serving college students in Arkansas.

The site includes public ministry pages, Sanity-powered devotionals and updates, and a Mailchimp newsletter signup.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Sanity CMS via `next-sanity`
- Mailchimp newsletter API
- Lucide icons

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Environment Variables

Create `.env.local` with the needed integration values.

Mailchimp:

```text
MAILCHIMP_API_KEY=
MAILCHIMP_AUDIENCE_ID=
MAILCHIMP_SERVER_PREFIX=
```

Contentful variables may exist in the current local environment, but the app currently uses Sanity for posts.

```text
CONTENTFUL_SPACE_ID=
CONTENTFUL_ACCESS_TOKEN=
CONTENTFUL_PREVIEW_ACCESS_TOKEN=
```

## Content Model

Sanity posts are split by category slug:

- `devotional`: shown on `/devotional` and `/devotional/[slug]`
- `update`: shown in Latest Updates sections and `/updates/[slug]`

The Sanity project is configured in:

```text
lib/sanity.ts
```

Shared post queries and types live in:

```text
lib/posts.ts
```

## Routes

Public pages:

- `/`
- `/about-us`
- `/giving`
- `/contact`
- `/devotional`
- `/devotional/[slug]`
- `/updates/[slug]`

API routes:

- `/api/subscribe`

## Design System Notes

Design guidance is documented in:

```text
DESIGN.md
```

Shared components include:

- `PageHero`
- `PostHero`
- `PostCard`
- `PostBody`
- `Navbar`
- `Footer`
- `SubscribeForm`

## Deployment

This app is ready to deploy on Vercel or another Next.js-compatible host.

Make sure production environment variables are configured before enabling newsletter signup in production.
