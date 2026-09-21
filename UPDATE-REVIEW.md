# Loopcell update for approval

Prepared on 21 September 2026. **Local and tested; not uploaded or published.**

## Public changes
- A four-square amber favicon matching the existing logo, with embedded SVG and PNG versions.
- Rename **Help & privacy** to **About & FAQ**. Keep the existing panel; do not add a separate page.
- Clarify that clips and filenames are not uploaded, while Cloudflare handles normal connection data and may receive browser network-error reports.
- Restrict execution to the exact reviewed application script. Tests confirm injected inline scripts and event handlers are blocked.
- Give the help panel an accessible name and open it at its heading on small screens.

## Audit result
No personal identifiers, credentials or backdoor to the owner's system were found in the reviewed public source. The app is a static download running in each visitor's browser; it does not connect visitors to the owner's computer. See [the detailed audit](SECURITY-AUDIT.md) for evidence and limitations. This does not establish the security of deployment accounts, browsers or the owner's device.

## Validation
13 Chrome regressions; seven additional security/interface checks; final Firefox, WebKit and Chrome touch smoke tests. Desktop/mobile screenshots and favicon inspected. No personal media used. See [test report](TEST-REPORT.md).

## Exact publication scope
Upon explicit approval, upload the prepared release to the existing **private dgh1999/loopcell** repository and deploy only **index.html** and **_headers** to the existing Cloudflare Pages **loopcell** project, updating loopcell.app and loopcell.pages.dev. The two-file public payload contains no private reports or account details. No new service, paid feature, analytics or separate FAQ page is included.

Repository update files: index.html, package.json, README.md, DEPLOYMENT.md, TEST-REPORT.md, SECURITY-AUDIT.md, UPDATE-REVIEW.md, about-desktop.png, about-mobile.png, favicon-preview.png, scripts/prepare-site.cjs, tests/security.cjs, site/index.html and site/_headers. Existing files not listed are unchanged.

The current live release remains available through Cloudflare's deployment history for rollback. Repository upload and production publication are separate manual steps.

## Candidate identity
HTML SHA-256: `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef`

Publication completed; see the verification record below.

## Publication verification — 21 September 2026

Published with the user's explicit approval. Cloudflare production deployment `7bdd0df3-f663-421c-a50c-9e8f571a0feb` succeeded, created at `2026-09-21T15:14:05.171718Z`. Only index.html and _headers were deployed.

Both https://loopcell.app and https://loopcell.pages.dev returned the exact approved 242,841-byte HTML with SHA-256 `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef`. The response script policy matches the approved hash and blocks script attributes. Embedded PNG/SVG favicons and About & FAQ are present. Audit and build-script URL probes returned the app fallback rather than private contents.

Live Chrome acceptance checks passed: all four sample videos ready and playing without media errors, Pause all and resume, About & FAQ opening at its named heading, and Got it closing the panel. The live panel was visually inspected. These checks use generated samples, not personal media; previous physical-device and account-audit limitations remain.
