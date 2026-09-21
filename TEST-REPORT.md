# Loopcell validation report — 21 September 2026

Status: public release is live at https://loopcell.app and https://loopcell.pages.dev through a manual Cloudflare Pages Direct Upload. Tests use generated synthetic clips only. The supplied original HTML was preserved separately and never overwritten.

## Regression results

- PASS: Empty state and no external requests
- PASS: Bundled demo actually decodes and plays four distinct clips
- PASS: Pause survives shuffle and resize; next global click resumes
- PASS: Unmute survives layout change; solo and mute remain consistent
- PASS: Pin survives shuffle; expand preserves video and Escape restores focus
- PASS: Different clip lengths never cause simultaneous duplicate assignments
- PASS: Fewer files than cells: two players, no duplicated files
- PASS: Bad media skipped without stalling healthy media
- PASS: All-invalid selection terminates with clear feedback
- PASS: Clear wall releases all object URLs and media players
- PASS: Layout persists; filenames and footage are not persisted
- PASS: Mobile layout stays within viewport and top controls have names
- PASS: No uncaught errors or outbound web requests

## Additional checks

- PASS 1x1 synthetic playback, unique assignments, equal cell boxes
- PASS 2x2 synthetic playback, unique assignments, equal cell boxes
- PASS 3x3 synthetic playback, unique assignments, equal cell boxes
- PASS 6x6 synthetic playback, unique assignments, equal cell boxes
- PASS filename safely rendered as text
- PASS dropped file loads
- PASS playback with unavailable local storage

## Browser coverage

- Firefox: pass; 153.0
- WebKit: pass; 26.5
- Chrome touch: pass; 153.0.8010.48

Chrome regressions ran against the final app, and the portable test harness shipped with this package also passed all 13 checks. Firefox/WebKit and touch smoke tests cover sample playback, pause/shuffle, clearing filenames, absence of uncaught errors, and touch-control visibility. A later CSS fix constrained videos to their cell boxes and was regression-tested in Chrome.

## Visual and source review
Desktop and mobile screenshots inspected. Corrected mixed-aspect video sizing after visual review; video bounds are now asserted in the Chrome test. Independent read-only review covered scheduling, shuffle/pins, disposal and replacement-event guards. Its clear-state filename cleanup and expanded-failure focus findings were fixed.

## Limits
- WebKit automation is not a physical Safari/iPhone test; touch emulation is not a physical phone test.
- Large-grid checks cover 1, 4, 9 and 36 small generated clips on this Mac, not sustained performance or arbitrary 4K/HEVC footage.
- No listening test or real user media was used. Mute/solo state is verified programmatically.
- User-initiated native folder selection still needs an acceptance check on target devices. File selection and file drag-and-drop were automated.
- Independent live verification below covers HTTP responses and deployed-source identity. It does not by itself verify live browser playback, native folder selection, registrar status or every CDN setting.

## Loopcell rebrand validation

- Rebuilt the standalone app and identical site copy with Loopcell title, visible name and description.
- Re-ran all 13 portable Chrome regression checks successfully, including branding assertions, layout persistence, media lifecycle, keyboard controls and no outbound requests.
- Re-ran Firefox, WebKit and Chrome touch smoke checks successfully.
- Refreshed desktop empty/demo and mobile touch screenshots; inspected desktop and touch views for layout and branding.
- Retained the existing layout-storage key, test environment variable and output paths. Existing same-origin grid preferences remain compatible; a new domain has separate browser storage.
- Earlier additional large-grid checks above remain evidence from the functional release; only branding and release documentation changed in this pass.
- Domain and hosting setup occurred after this local rebrand validation; live HTTP verification is recorded separately below.

## Independent live HTTP verification — 21 September 2026

Ordinary read-only HTTPS requests were made to both public hosts using the system HTTP client with certificate verification enabled. No browser automation, credentials, registrar APIs or remote writes were used in this independent check.

- PASS: both root URLs returned HTTP 200 with `text/html; charset=utf-8`.
- PASS: each response was exactly 240,006 bytes and matched the local HTML SHA-256 shown below.
- PASS: the configured Content-Security-Policy, `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff` and camera/microphone/geolocation Permissions-Policy were present on both hosts.
- PASS: all four bundled sample payloads remained embedded in the returned HTML.
- PASS: no external script source or known analytics-injection markers were present. Byte-for-byte identity with the reviewed local app is the stronger evidence that no HTML injection occurred in these responses.
- PASS: six private-file probes per host (`README.md`, `DEPLOYMENT.md`, `LAUNCH-PLAN.md`, `TEST-REPORT.md`, `package.json`, `tests/smoke.cjs`) returned the same app HTML. These paths use fallback routing; the requested private content was not served.

The deployment method is manual Pages Direct Upload, with no automatic Git deployment integration. The private repository and domain-registration details are deployment-session records, not independently established by this HTTP-only check.

## Live browser acceptance check — deployment session

The main deployment check separately used Chrome at https://loopcell.app:
- PASS: Loopcell interface and sample wall rendered correctly; screenshot inspected.
- PASS: four sample videos reached readyState 4, playing and muted, with no media errors.
- PASS: decoded sample dimensions were 480×270, 480×270, 400×400 and 270×480.
- PASS: Pause all paused all four players; playback resumed successfully.

The Cloudflare account check recorded production deployment `41023080-bea5-4cc2-a0bb-2e63f413d5fb` as successful, created `2026-09-21T14:53:25.59374Z`. The project recorded `web_analytics: null` and `source: null`, consistent with no configured Pages analytics or Git source integration. These account and browser checks are distinct from the independent HTTP check above.

## Initial deployed release identity

HTML SHA-256: `72d103ada2de6f801c9b9e362218a6fd597d65c6518b011b88f53b143fe39a2f`

## Prepared update — 21 September 2026, not published

- All 13 Chrome regression checks passed on the favicon, renamed panel and script-hash candidate. The subsequent changes only clarified hosting wording and added a labelled, focusable heading; playback JavaScript is unchanged.
- Seven additional security/interface checks passed on the final candidate: exact response/meta script hashes; bundled playback under response CSP; injected inline script blocked; injected HTML handler blocked; four-cell SVG/PNG favicon; desktop/mobile About & FAQ panel, top-of-panel opening and Escape; HTML-like filename displayed as plain text.
- Final-candidate Firefox 153, WebKit 26.5 and Chrome 153 touch smoke checks passed, including help-panel initial focus and top scroll position.
- Desktop and mobile panel screenshots and the 32px favicon were inspected. A mobile auto-focus issue was corrected so the panel starts at its heading.
- Tests intercept a synthetic HTTPS origin with the candidate's exact response CSP. Local zero-request tests describe application requests and do not imply that live hosting emits no diagnostics: Cloudflare supplies NEL reporting headers.
- The independent audit found no personal identifiers, credentials or owner-system backdoor in the initial live source. Candidate verification is recorded in SECURITY-AUDIT.md.

Final candidate HTML SHA-256: `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef`

Live post-deployment checks are recorded below.

## Publication verification — 21 September 2026

Published with the user's explicit approval. Cloudflare production deployment `7bdd0df3-f663-421c-a50c-9e8f571a0feb` succeeded, created at `2026-09-21T15:14:05.171718Z`. Only index.html and _headers were deployed.

Both https://loopcell.app and https://loopcell.pages.dev returned the exact approved 242,841-byte HTML with SHA-256 `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef`. The response script policy matches the approved hash and blocks script attributes. Embedded PNG/SVG favicons and About & FAQ are present. Audit and build-script URL probes returned the app fallback rather than private contents.

Live Chrome acceptance checks passed: all four sample videos ready and playing without media errors, Pause all and resume, About & FAQ opening at its named heading, and Got it closing the panel. The live panel was visually inspected. These checks use generated samples, not personal media; previous physical-device and account-audit limitations remain.
