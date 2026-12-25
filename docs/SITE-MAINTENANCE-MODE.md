# Site Maintenance (Lock) Mode — Developer Guide

The site has a built-in lock screen. When the lock is on, every public page
shows `app/site-paused/page.tsx` (a short "site temporarily unavailable"
message with the phone number and email). When the lock is off, the full
official site shows.

## Current state

The site is **ACTIVE** (lock is off). The client paid half of the hosting
cost. The remaining half is due in about three months. Keep the lock files in
the project — do not delete them.

## How the switch works

| File | Purpose |
| --- | --- |
| `middleware.ts` | Reads the `SITE_ACTIVE` environment variable and shows the lock page when it is `"false"`. |
| `app/site-paused/page.tsx` | The lock screen page, served at `/site-paused`. It is not indexed by search engines. |
| `app/(site)/layout.tsx` | Navbar, chat widget and footer for the real site. The lock page is outside this group, so it has no navbar or footer. |

Rules in `middleware.ts`:

- `SITE_ACTIVE` is `"false"` → all public pages show `/site-paused`.
- `SITE_ACTIVE` is `"true"` or not set → the real site shows, and `/site-paused`
  redirects to `/`.
- `/api/...`, Next.js internal files and static files (anything with a dot in
  the path) are never locked.

The lock is **off by default**. If the variable is missing, the site is active.

## Set the mode to ACTIVE (site live)

1. Open the hosting environment variables.
   - Vercel: Project → **Settings** → **Environment Variables**.
2. Set `SITE_ACTIVE` to `true`, or delete the variable. Both make the site live.
3. Redeploy the project (or restart the server for a local/self-hosted run).
4. Check that `https://alanrepairservice.com/` shows the real home page and
   that `/site-paused` redirects to `/`.

For local development, add this line to `.env.local`:

```
SITE_ACTIVE=true
```

On the command line you can also run:

```
SITE_ACTIVE=true ./node_modules/.bin/next build
SITE_ACTIVE=true ./node_modules/.bin/next start
```

## Set the mode to LOCKED (maintenance page)

Use this only if the client does not pay the remaining half.

1. Add `SITE_ACTIVE=false` to the hosting environment variables.
2. Redeploy (or restart the server).
3. Check that `/` shows the lock page. Any other page, such as `/about`, also
   shows the lock page.

## Notes

- The environment variable is read at server start, not at build time. A
  redeploy or restart is still needed after you change it.
- The contact form API (`/api/contact`) keeps working while the site is locked.
- To change the lock page text, edit `app/site-paused/page.tsx`. Do not move it
  inside `app/(site)/`, or it will get the navbar and footer again.
- If you delete `middleware.ts`, the lock stops working. Keep it while any
  payment is still open.
