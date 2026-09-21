# Loopcell — initial release candidate

Loopcell is a private, self-contained video wall for local clips. Open `index.html`, choose a folder or files, or try the bundled sample wall. No installation, account, upload or external runtime dependencies.

## Included
- Configurable 1–6 rows and columns, with four cells as the default.
- Shared scheduling prevents the same file being assigned to two cells. Extra cells remain empty when there are fewer playable files.
- Pause/play, global sound control, solo sound, shuffle, pin, next, seeking and expand with Escape to return.
- Pin loops the current clip; Next releases the pin. When all playable files are on screen, a cell replays its current clip.
- Layout changes preserve surviving players. Shuffle preserves cell pause/mute choices and pinned clips. Loading a new selection starts a fresh, muted session.
- Unsupported/corrupt files are skipped for the current session; all-invalid folders terminate with feedback.
- Local storage contains only row and column preferences. No filenames, footage, favourites or history are persisted. Clear wall releases media resources and clears filename displays.
- Four original procedural sample clips, embedded in the HTML; no sample downloads.

## Status
Selected name: **Loopcell**. Selected domain: **loopcell.app**; registration and deployment are handled separately and this package does not claim domain ownership.

Locally prepared and tested; **not published**. Repository should remain private. No remote repository, account or domain is created by this package. Publicly hosting a browser app necessarily delivers its HTML/JavaScript to visitors even if the GitHub repository is private.

## Files
- `index.html`: standalone app and editable source.
- `site/`: exact public deployment payload (app and security headers only).
- `LAUNCH-PLAN.md`: private project plan and approval boundaries.
- `TEST-REPORT.md`: tested behaviour and limitations.
- `DEPLOYMENT.md`: review and publication instructions.
- `tests/smoke.cjs`: repeatable Chrome/Chromium regression checks, using only bundled synthetic samples.

## Development tests
The existing output folder, test environment variable and `video-wall.layout.v1` storage key are retained for compatibility. The name change preserves existing layout preferences on the same browser origin; preferences do not transfer automatically to a new domain.

The app itself has no package dependencies. The optional test harness uses Playwright. After installing development dependencies, run `npm test`. It creates `.test-work/` with generated fixtures and screenshots. A system Chrome installation is used on macOS when available; otherwise install Playwright Chromium. No personal files are required for testing.

## Scope and limitations
Desktop-first. A mobile viewport and browser engines have been tested, but physical iPhone/Android devices and every codec have not. Browser format support varies. Four/nine/36-cell checks use low-resolution synthetic footage and do not establish a universal performance limit. No synchronised comparisons, favourites, file deletion, editing, cloud sharing, analytics or accounts in this release.

## Licence decision
The repository remains private and no public open-source grant is applied in this preparation package. MIT is the proposed option for a later open-source release, subject to confirming attribution and publication. Generated sample clips may be included in that release; they contain no user media or external stock footage.
