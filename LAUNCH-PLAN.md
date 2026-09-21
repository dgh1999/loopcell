# Loopcell: initial launch plan

Status: Loopcell is live at https://loopcell.app and https://loopcell.pages.dev as of 21 September 2026. The private repository is https://github.com/dgh1999/loopcell. The first release used Cloudflare Pages Direct Upload through the dashboard; automatic Git deployment is not configured. The purchased domain expires on 21 September 2027 and automatic renewal is disabled.

## Purpose
A free, hosted, private video wall: open a link, choose local clips and start watching. Prioritise dependable playback, minimal setup and an uncluttered interface. Treat this as a potential small product; demand and willingness to pay remain unproven.

## Phase 1 — launch-ready core (completed for first release)
- Preserve the supplied prototype as a reference; build a self-contained browser app with no external runtime dependencies, uploads, accounts, ads or analytics.
- Fix duplicate scheduling, unsupported-media recovery, global state, resource cleanup and accessible controls.
- Provide sample content, file/folder selection, file drag-and-drop, responsive grid, pause, mute/solo, shuffle, next, pin and expand.
- Remember layout preferences only. Never store selected footage or filenames without a future explicit product decision.
- Keep large grids optional; recommend four clips by default and explain device-dependent performance.
- Prepare source, privacy/help text, deployment instructions and release notes; retain the public-licence decision for later.
- Validate scheduler and state regressions, bad-file recovery, responsive layout, keyboard operation and actual local playback where tooling permits. Record exact test coverage and limits.

## Phase 2 — publication (first deployment completed)
- Selected Loopcell and registered loopcell.app. Keep the repository private.
- Published only app assets to Cloudflare Pages using manual Direct Upload. No internal plans or personal media are included in the public payload.
- Verified public HTTPS responses, exact app identity, security headers, embedded samples and absence of private-document responses.
- Keep GitHub source updates and manual website deployments separate. Future public changes should be reviewed and published only within the user's authorised scope.
- MIT remains a possible later public-source licence; no public open-source grant has been applied.
- Review domain renewal before 21 September 2027 because automatic renewal is disabled.

## Phase 3 — first users
- Create a short demonstration with generated sample clips, and prepare channel-specific launch drafts.
- Start with relevant communities and a small group of testers, then consider Show HN. Check each channel's current rules. Every external message needs its own final approval.
- Add clear page metadata and useful help content. Search Console and optional privacy-conscious aggregate analytics require separate setup approval.
- Aim for 100 relevant trials as an initial learning target, not a traffic forecast. Use voluntary feedback to learn who loads their own footage and returns.

## Phase 4 — evidence-led expansion
Prioritise favourites and portable shortlists if requested; test comparison and presentation modes separately. Avoid cloud storage, editing, AI processing and subscriptions until recurring user demand justifies the complexity.

## Operating assumptions
Static hosting can be free; local playback creates no video-processing bill. Reserve 2–4 maintenance hours/month once stable, and 2–3 hours/week for initial distribution. Launch without advertising or paid acquisition. Open source helps inspectability and credibility but does not guarantee traffic or contributions.

## Current scope and remaining decisions
Confirmed: polished free wall, original sample demo, pin/expand/skip and remembered layout; no favourites or shortlist export in this release. The repository is private and the app is publicly hosted. Future feature expansion, any public-source licence, analytics, promotion and renewal arrangements remain separate decisions.

## Naming decision
The user selected **Loopcell** and purchased **loopcell.app**. No trademark clearance is claimed. Existing local release paths and the layout-storage key remain unchanged for compatibility.
