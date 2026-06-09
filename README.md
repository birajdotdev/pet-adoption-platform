# Happy Paws

Vite + React pet adoption platform migrated from Appwrite to Convex, with Clerk authentication.

## Scripts

```bash
pnpm install
pnpm run dev
pnpm build
```

`pnpm run dev` runs Convex and starts Vite.

## Frontend Env

Create `.env.local` with:

```bash
CONVEX_DEPLOYMENT=...
VITE_CONVEX_URL=...
VITE_CONVEX_SITE_URL=...
VITE_CLERK_PUBLISHABLE_KEY=...
```

## Convex Env

Set backend env vars with `pnpm exec convex env set`.

Required for Clerk auth:

```bash
pnpm exec convex env set CLERK_JWT_ISSUER_DOMAIN "https://your-clerk-domain"
```

Admin access can come from either a Clerk JWT `role: "admin"` claim or this fallback:

```bash
pnpm exec convex env set ADMIN_EMAILS "admin@example.com"
```

Email notifications use the Convex Resend component. They are skipped unless `RESEND_API_KEY` is set. By default, Resend test mode is enabled and only `@resend.dev` test recipients are sent.

```bash
pnpm exec convex env set RESEND_API_KEY "re_..."
pnpm exec convex env set EMAIL_FROM "Happy Paws <noreply@yourdomain.com>"
pnpm exec convex env set NOTIFICATION_EMAILS "admin@example.com"
pnpm exec convex env set RESEND_TEST_MODE "false"
```

For production email, verify the sending domain in Resend before setting `RESEND_TEST_MODE=false`.
