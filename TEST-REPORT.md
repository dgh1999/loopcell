# Loopcell local validation report — 21 September 2026

Status: initial release candidate, not publicly deployed. Tests use generated synthetic clips only. The supplied original HTML was preserved separately and never overwritten.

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
- No live domain, CDN configuration or deployed-site behaviour has been tested. No uploads/publications have occurred.

## Loopcell rebrand validation

- Rebuilt the standalone app and identical site copy with Loopcell title, visible name and description.
- Re-ran all 13 portable Chrome regression checks successfully, including branding assertions, layout persistence, media lifecycle, keyboard controls and no outbound requests.
- Re-ran Firefox, WebKit and Chrome touch smoke checks successfully.
- Refreshed desktop empty/demo and mobile touch screenshots; inspected desktop and touch views for layout and branding.
- Retained the existing layout-storage key, test environment variable and output paths. Existing same-origin grid preferences remain compatible; a new domain has separate browser storage.
- Earlier additional large-grid checks above remain evidence from the functional release; only branding and release documentation changed in this pass.
- Domain ownership, account setup and deployment are outside this local rebrand validation.

## Release identity

HTML SHA-256: `72d103ada2de6f801c9b9e362218a6fd597d65c6518b011b88f53b143fe39a2f`
