# BLF website

A bilingual, locally runnable React website for the Business Leadership Forum.

## Run locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Open the local address Vite prints in the terminal. To create and preview a production build, run `npm run build` and `npm run preview`.

## Included

- Responsive English and Arabic pages with persistent language selection and RTL layout.
- Branded loading screen, animated route transitions, and motion-reduced accessibility support.
- Home, About, Programs, Opportunities, Opportunity detail, Business Network, News, Article, Events, Volunteer, Contact, Privacy and Terms pages.
- Search and filters over published opportunities managed in Supabase.
- Membership, volunteer, contact, event registration, and investment forms backed by Supabase.
- Bilingual assistant with curated replies, links to site pages and a tap-to-call handoff.
- BLF uploaded logos, bilingual typography, and brand colors.

## Production and content

Published listings, programs, events, articles, and board members are managed in Supabase. Empty sections show an appropriate empty state. Form submissions are saved in Supabase; email notifications are queued until the destination mailbox is set up. See [FORM-NOTIFICATIONS.md](FORM-NOTIFICATIONS.md).

Cloudflare Workers Builds deploys the `main` branch to the `blf-forum` Worker. The production build requires the public Supabase URL and publishable key as build environment variables. The Worker serves `blf-sy.org` and `www.blf-sy.org` through its configured routes; the notification Worker is deployed separately.

English text uses Georgia when installed and the device's serif fallback otherwise. Arabic uses the included official Cairo variable font. Language labels and the bilingual footer use the font matching the language of their text.

The production site serves its photos, seals and Cairo font from `public/media/v1`. Photos have 640, 1100 and 1600 pixel variants. Publish an updated media file under a new versioned URL because the build configures long-lived caching.

## Code layout and checks

- `src/app` owns the app shell, navigation, and shared stylesheet.
- `src/pages`, `src/investor`, and `src/assistant` contain their respective screens. `src/shared` contains reused UI, translations, and public catalogue data.
- `worker` contains the assistant endpoint, HTTP handling, and curated answers. `build/assetHeaders.js` generates Cloudflare security and caching headers from the configured public Supabase origin.
- `npm test` runs the assistant and HTTP regression checks. `npm audit` checks the dependency lockfile, and `npm run deploy:check` builds and packages the production project without publishing.

## Investor accounts

The Investor Workspace checks the current user with Supabase Auth before showing account information. Sign-up uses email and password with email confirmation. The account flow also supports password reset, resending confirmation, and signing out of the current browser.

1. Use a BLF Supabase project. In **Authentication**, enable the Email provider, account sign-up, and **Confirm email**. Use a minimum password length of at least 12 characters.
2. Set the Supabase Site URL to the website origin. Allow the exact redirect URL `http://127.0.0.1:5173/investor/auth/callback` for local work and the matching `/investor/auth/callback` URL on the production origin. Confirmation and recovery links should be opened in the browser that requested them. [Supabase redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from the BLF project. Use the same public values as build variables in Cloudflare. Vite embeds them at build time. Keep service role, secret API keys, and SMTP credentials out of the frontend.
4. Configure custom SMTP in the BLF Supabase project before opening registration to the public. The built-in sender is limited to eligible project team addresses. [Supabase SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp)

The workspace examples use the public project catalogue. Add ownership policies in Supabase before exposing future saved opportunities, requests, or private documents to accounts.

## Assistant and Cloudflare Worker

The public answer catalogue is [worker/knowledge-base.js](worker/knowledge-base.js). Edit the Arabic and English answer together, and keep public links and the contact details current. Use the existing topic descriptions and search terms as a pattern for new entries. Keep private board materials, investor documents and personal details out of the catalogue.

The Worker can also show up to three recent published opportunity, program, event, or news titles from Supabase. `PUBLIC_CATALOGUE_URL` and `PUBLIC_CATALOGUE_KEY` are public project settings, not service credentials; database row-level security remains the authorization boundary. Update them when migrating projects, and never replace the publishable key with a secret key. A failed catalogue lookup leaves the curated answer available.

Vite's development server can answer common questions from the catalogue without a Cloudflare login. The `/api/assistant` endpoint on a deployed Worker can use the Workers AI binding to match questions to that catalogue. The browser receives curated text and contact actions. No API key is needed in the frontend.

Use Node.js 22 or later for the Cloudflare tooling. Sign in to the intended Cloudflare account with `npx wrangler login`, then confirm the account with `npx wrangler whoami`. From the project directory:

```bash
npm ci
npm run deploy:check
npm run dev:cloudflare
npm run deploy
```

`deploy:check` packages the Worker and Vite assets without publishing. `deploy` publishes the configured `blf-forum` Worker. Workers AI is enabled to route questions to curated answers; the model does not generate factual replies. Set `ASSISTANT_AI_ENABLED` to `"false"` to use only local keyword routing. Inference is protected by a per-IP rate limiter and falls back to local routing or the contact handoff when unavailable. `dev:cloudflare` uses the account's live Workers AI allocation. On Workers Free, requests exceeding the daily free AI allocation fail and the assistant falls back; other plans may incur charges. See [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) and [Wrangler authentication](https://developers.cloudflare.com/workers/wrangler/commands/general/).

