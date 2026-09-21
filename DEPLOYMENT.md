# Loopcell deployment

## Current state — 21 September 2026
- Public app: https://loopcell.app
- Cloudflare Pages address: https://loopcell.pages.dev
- Private GitHub repository: https://github.com/dgh1999/loopcell
- Deployment method: **Cloudflare Pages Direct Upload through the dashboard**.
- **No automatic Git deployment integration is configured.** Repository updates and website deployments are separate actions. The project account check recorded `source: null` and `web_analytics: null`.
- Successful initial production deployment: `41023080-bea5-4cc2-a0bb-2e63f413d5fb`, created `2026-09-21T14:53:25.59374Z`.
- The deployment setup recorded an active custom domain and a proxied apex CNAME pointing to `loopcell.pages.dev`.
- Domain registration expires **21 September 2027**; **automatic renewal is disabled**. Review renewal before that date. Registration and account details were recorded during account setup; the independent HTTP check did not access credentials or registrar APIs.

## Public payload
Only `site/index.html` and `site/_headers` are uploaded to the public site. The HTML contains code, styling and four generated samples. Private project plans, business notes, local file paths, package metadata and test source are not part of the public payload.

Initial-release HTTPS checks confirmed both hosts served the exact initial app. Probing `/README.md`, `/DEPLOYMENT.md`, `/LAUNCH-PLAN.md`, `/TEST-REPORT.md`, `/package.json` and `/tests/smoke.cjs` returned the app HTML through fallback routing, not the requested private documents. A 200 response on an unknown path therefore does not mean that file is exposed.

## Updating the live site
1. Make and review the intended local changes, then run the relevant tests.
2. Run `npm run prepare:site`. This calculates the executable script hash, updates the HTML policy, copies the source to `site/index.html`, and writes `site/_headers`. Editing JavaScript without refreshing the hash will block playback. Run `npm test` and `npm run test:security`.
3. Obtain explicit approval for the exact repository update before uploading. Update the private repository separately; do not include personal media, credentials, local fixtures or unrelated workspace files.
4. Prepare an archive containing only `index.html` and `_headers` at its root. Review the exact public change and obtain any required publication approval.
5. Upload that public payload as a new deployment in the existing Cloudflare Pages project. A GitHub commit alone does not deploy it.
6. Verify both public addresses, deployed HTML identity, sample playback, controls and security headers. Check the live browser for unwanted external requests.
7. Keep a previous deployment available for rollback.

The app is static and needs no framework build, Functions, storage bucket or backend API. Keep Cloudflare Web Analytics and other script injection disabled; the app deliberately blocks outbound connections and remote scripts. Do not enable new analytics or account features without the user's approval.

## Initial-release response headers
- Content-Security-Policy restricts default sources, outbound connections, fonts, objects, base URLs, form actions and framing. Only the app's inline scripts/styles and blob/data media are permitted.
- Referrer-Policy: `no-referrer`
- X-Content-Type-Options: `nosniff`
- Permissions-Policy: `camera=(), microphone=(), geolocation=()`

## Promotion
A public site is now available; community announcements have not been authorised by this deployment record. Sending or posting an announcement still needs review of exact text, destination and time, followed by explicit delivery approval.

## Prepared security and interface update
The local candidate has not been uploaded or deployed. Its policy allows only the SHA-256 hash of the reviewed application script and explicitly blocks inline HTML event handlers. Inline styles remain allowed for the current layout. Embedded PNG/SVG favicons need no extra public files. Cloudflare NEL hosting diagnostics are disclosed separately from local video handling. `UPDATE-REVIEW.md` identifies the exact candidate and approval scope.

## Publication verification — 21 September 2026

Published with the user's explicit approval. Cloudflare production deployment `7bdd0df3-f663-421c-a50c-9e8f571a0feb` succeeded, created at `2026-09-21T15:14:05.171718Z`. Only index.html and _headers were deployed.

Both https://loopcell.app and https://loopcell.pages.dev returned the exact approved 242,841-byte HTML with SHA-256 `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef`. The response script policy matches the approved hash and blocks script attributes. Embedded PNG/SVG favicons and About & FAQ are present. Audit and build-script URL probes returned the app fallback rather than private contents.

Live Chrome acceptance checks passed: all four sample videos ready and playing without media errors, Pause all and resume, About & FAQ opening at its named heading, and Got it closing the panel. The live panel was visually inspected. These checks use generated samples, not personal media; previous physical-device and account-audit limitations remain.
