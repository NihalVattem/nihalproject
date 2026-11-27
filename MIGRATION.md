# Tutor_AI: Firebase / Cloudflare migration checkpoint

Deployed November 24, 2026 to https://tutorai.vattemnihal.workers.dev. Cloudflare version 511717f3-dced-45ab-bd2f-69f39515323c. The existing ChatGPT-hosted site is unchanged.

## What is ready

- Existing Tutor_AI whiteboard, speech, microphone, saved lessons and account-page styling retained.
- Google and email/password login using the Firebase project `tutorai-a5549`.
- Firebase verifies ID tokens on the server; incoming ChatGPT identity headers are not trusted.
- Secure HttpOnly cookie, same-origin write checks, logout and token refresh.
- Verified owner email `vattemakshith@gmail.com` retains upload testing access. No other email is an owner.
- Firebase users use a new ID namespace; existing ChatGPT lessons are not migrated.
- The console shows Google and Email/Password enabled and the workers.dev hostname authorized.

## Remaining before launch

1. Deployment authorized with a temporary Workers Scripts Edit + D1 Edit token expiring December 1, 2026. The token is not stored in this archive.
2. D1 database `tutorai-lessons` created, UUID `27f77bcf-931f-45e1-b1ca-6932138fcfb8`, and SQL migration applied successfully.
3. Google sign-in verified in the live browser: redirected to a personalized home screen. My Lessons opened without errors.
4. Set `GEMINI_API_KEY` and `GROQ_API_KEY` as Worker secrets directly in Cloudflare. No private AI keys are included in this archive.
5. Build and deployment completed; Google sign-in and My Lessons page verified. Still verify email registration, logout, lesson save/delete, voice and microphone after adding AI secrets.
6. Payments are still unconnected. Trial/plan checkout remains disabled; no charges occur. This is not a payment-ready launch.

## Commands (once deployment access is authorized)

Use Node 22+ and pnpm 11.25.0. Install dependencies with `pnpm install --frozen-lockfile`.

```sh
pnpm exec wrangler d1 create tutorai-lessons
# Copy the returned database UUID into wrangler.external.jsonc before continuing.
pnpm exec wrangler d1 migrations apply tutorai-lessons --remote --config wrangler.external.jsonc
pnpm exec vite build --config vite.external.config.ts
pnpm exec wrangler deploy --config dist/server/wrangler.json
```

Do not use the original Sites publishing helper or default build config for this external migration. Generated output is included as a checkpoint, but rebuild after setting the database UUID.

## Validation performed

- TypeScript type check and external production build.
- Firebase project/identity/expiry/owner verification, Google rejection handling, origin checks and logout cookie tests (mocked Google responses).
- Existing tutor network, board fraction, speech queue and saved lesson isolation tests.

Live Google sign-in and external deployment were verified. Actual AI services and microphone audio have not been tested: GEMINI_API_KEY and GROQ_API_KEY are absent in Cloudflare. Email/password provider is enabled but live email registration was not exercised. Session verification depends on Google's availability. The browser loads the Firebase SDK from Google's official CDN.

## Sources consulted

https://firebase.google.com/docs/reference/rest/auth
https://firebase.google.com/docs/auth/admin/verify-id-tokens
https://firebase.google.com/docs/auth/web/google-signin
