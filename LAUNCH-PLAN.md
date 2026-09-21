# Loopcell: initial launch plan

Status: local release candidate built and validated on 21 September 2026. The chosen name is Loopcell and selected domain is loopcell.app. Account setup, domain purchase and deployment are tracked separately; payment requires final exact-price approval.

## Purpose
A free, hosted, private video wall: open a link, choose local clips and start watching. Prioritise dependable playback, minimal setup and an uncluttered interface. Treat this as a potential small product; demand and willingness to pay remain unproven.

## Phase 1 — launch-ready core (current work)
- Preserve the supplied prototype as a reference; build a self-contained browser app with no external runtime dependencies, uploads, accounts, ads or analytics.
- Fix duplicate scheduling, unsupported-media recovery, global state, resource cleanup and accessible controls.
- Provide sample content, file/folder selection, file drag-and-drop, responsive grid, pause, mute/solo, shuffle, next, pin and expand.
- Remember layout preferences only. Never store selected footage or filenames without a future explicit product decision.
- Keep large grids optional; recommend four clips by default and explain device-dependent performance.
- Prepare source, privacy/help text, deployment instructions and release notes; retain the public-licence decision for later.
- Validate scheduler and state regressions, bad-file recovery, responsive layout, keyboard operation and actual local playback where tooling permits. Record exact test coverage and limits.

## Phase 2 — review and publication
- Use the chosen Loopcell name and loopcell.app domain; confirm copyright attribution and hosting/account destination.
- Present the exact release and GitHub/public-site publication scope for fresh approval. No uploads, public repositories, domain purchases, account changes or announcements before that approval.
- Confirmed preparation route: private repository for now and Cloudflare static hosting. MIT remains a possible later public-release licence, not applied to this private preparation package. Buy one reasonably priced custom domain only after exact price approval; provisional annual allowance GBP 10–20.
- Check repository contents and demo licensing before release; deployment contains only app assets, not internal plans or user files.
- Verify the live site after the approved deployment, including loading clips and no unwanted external requests.

## Phase 3 — first users
- Create a short demonstration with generated sample clips, and prepare channel-specific launch drafts.
- Start with relevant communities and a small group of testers, then consider Show HN. Check each channel's current rules. Every external message needs its own final approval.
- Add clear page metadata and useful help content. Search Console and optional privacy-conscious aggregate analytics require separate setup approval.
- Aim for 100 relevant trials as an initial learning target, not a traffic forecast. Use voluntary feedback to learn who loads their own footage and returns.

## Phase 4 — evidence-led expansion
Prioritise favourites and portable shortlists if requested; test comparison and presentation modes separately. Avoid cloud storage, editing, AI processing and subscriptions until recurring user demand justifies the complexity.

## Operating assumptions
Static hosting can be free; local playback creates no video-processing bill. Reserve 2–4 maintenance hours/month once stable, and 2–3 hours/week for initial distribution. Launch without advertising or paid acquisition. Open source helps inspectability and credibility but does not guarantee traffic or contributions.

## Open decisions
Confirmed: polished free wall, original sample demo, pin/expand/skip and remembered layout; no favourites or shortlist export in this release. Repository stays private. The user selected Loopcell and loopcell.app. Hosting account details, domain registration and publication are handled separately from this local package.

## Naming decision
The user selected **Loopcell** and **loopcell.app**. This is a naming decision, not confirmation of domain ownership or trademark clearance. Existing local release paths and the layout-storage key remain unchanged for compatibility.
