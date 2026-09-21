# Loopcell security and privacy audit

Date: 21 September 2026  
Scope: public responses from https://loopcell.app and https://loopcell.pages.dev, the matching generated HTML, all application JavaScript, and the four bundled sample videos.

## Conclusion

**No personal identifiers, credentials, backdoor or application route to the owner's computer was found in the reviewed public release.** No critical, high or medium severity finding was identified. This is a bounded source and HTTP review, not a guarantee against browser defects, compromised accounts or future code changes.

Reviewed HTML SHA-256: `72d103ada2de6f801c9b9e362218a6fd597d65c6518b011b88f53b143fe39a2f`  
Both public roots returned HTTP 200 and the identical 240,006-byte file over certificate-verified HTTPS.

## Findings and recommendations

| Severity | Finding | Evidence and action |
| --- | --- | --- |
| Low; defence in depth | The reviewed live release permits any inline script through `script-src 'unsafe-inline'`. | No injection path was found, but this policy provides less protection if one is introduced later. Replace it with the hash of the intended executable script in both the HTML policy and response headers; retest playback and controls. Planned hardening is not treated as deployed evidence in this snapshot. |
| Informational; privacy wording | Cloudflare supplies Network Error Logging headers. | Both hosts return `NEL` and `Report-To` pointing to Cloudflare's reporting service. Supporting browsers may send connection-failure reports even though the application has no analytics or upload code. Say “videos are not uploaded” and distinguish normal hosting/diagnostic data from selected media. Do not promise that nothing ever leaves a visitor's browser. |
| Informational; residual risk | Source safety does not establish account or device security. | No hosting credentials or native-system bridge is present. A compromised deployment account could nevertheless replace future app code and its policy. Keep deployment access restricted and account protection current; those controls were not inspected or changed. |

Hash policies permit the intended inline script without enabling arbitrary inline handlers. The current JavaScript uses event listeners/property assignment and contains no inline HTML event attributes or dynamic code evaluation. [MDN script-src documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src).

Cloudflare documents NEL as browser reporting for connectivity failures. The observed policy samples no successful requests; this is distinct from application analytics or video uploads. This review did not trigger or capture an actual NEL report. [Cloudflare NEL documentation](https://developers.cloudflare.com/network-error-logging/).

## Evidence

- **Personal information:** inspected readable HTML/JavaScript and searched for owner names, account handles, email addresses, local filesystem paths and common credential/private-key markers. No matches were found. Public response headers contain hosting/request identifiers, not an owner's contact details or authentication token.
- **Bundled media:** decoded the embedded Base64 payloads and inspected container and stream metadata with ffprobe. All four contain a single H.264 video stream and generic FFmpeg/x264 encoding/format tags. No author, contact, GPS, location or device-identity tags were reported. No personal library files were inspected.
- **Data flow:** file-picker/drop input → selected File objects → temporary blob URLs → browser video elements. Filenames and relative subfolder names go to `textContent` or `title`, not HTML execution sinks. Only row/column preferences are stored locally. Clear wall removes player resources and filename displays.
- **Code capabilities:** no fetch/XHR, WebSocket, beacon, WebRTC, external script, analytics script, service worker, shell/native bridge, dynamic script insertion or code evaluation was found. There is no backend endpoint or connection to a computer serving the owner's files in the reviewed app.
- **Headers:** both hosts provide the restrictive CSP, `frame-ancestors 'none'`, `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, and a Permissions-Policy denying camera, microphone and geolocation. No external runtime script was injected; public HTML exactly matches the reviewed local file.
- **Exposure checks:** on each host, requested README, deployment notes, test report, launch plan, this audit filename, package metadata, test source, `.env`, Git config/HEAD and the build-script path. All 22 probes returned the same app HTML through fallback routing. None returned the requested private content. The HTTP 200 status alone is therefore not evidence of a leaked file.

## What visitors can and cannot access

The app runs in each visitor's browser. Publishing this static file does not expose the owner's filesystem or create a remote-control connection to the owner's computer. A visitor's browser grants access to files they select or drop, including files within a selected folder; the current code filters those for video playback. It does not silently select other local files. [MDN file-input documentation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file).

Selected filenames can appear on that visitor's screen and remain in browser memory for the session. That is different from publishing or uploading them. A private source repository also does not conceal the JavaScript delivered by the public website.

## Limitations

This audit covers the named source hash and observed responses only. It is not a penetration test, browser/codec exploit assessment, forensic steganography examination, hosting-account audit, registrar/WHOIS anonymity check or exhaustive discovery of every possible public path. No account credentials, private media, registrar records or unrelated local files were accessed. No remote changes were made. Recheck the final source identity and CSP after the planned favicon/dialog/hardening update.

## Local candidate verification — 21 September 2026

**Local verification only; publication and live-header verification are pending for this candidate.**

HTML SHA-256: `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef` (242,841 bytes).

- Standalone and `site/index.html` are byte-for-byte identical. The executable JavaScript and bundled sample data are unchanged from the audited live release.
- Independently computed script hash `sAXoZtq7czrnaC5BD3Ubezpbc7XGf5wb10Sk4NCSSo8=` exactly matches both the HTML CSP and `site/_headers`. Both replace broad inline-script permission with this hash and deny script attributes. The earlier low-severity hardening recommendation is addressed in this local candidate.
- Reviewed `scripts/prepare-site.cjs`: it requires one embedded executable script, recomputes its hash, and writes matching HTML/header policies and the public copy. It has no remote operation.
- No new personal-identifier matches or remote capabilities found. Both favicons are embedded data: the PNG contains only IHDR/IDAT/IEND chunks; the decoded SVG contains shapes with no script, external references or event attributes.
- The existing dialog is now labelled About Loopcell and opened through About & FAQ. Its heading has `tabindex="-1"`, autofocus and an accessible label relationship. Browser focus behaviour is covered by the main validation run, not asserted from this source-only check.
- Revised privacy text accurately separates selected media from Cloudflare connection information and potential network-error reports. No separate FAQ page or external content was added.

The source-audit limitations above still apply. Recheck the deployed HTML hash and response CSP after publication.

## Publication verification — 21 September 2026

Published with the user's explicit approval. Cloudflare production deployment `7bdd0df3-f663-421c-a50c-9e8f571a0feb` succeeded, created at `2026-09-21T15:14:05.171718Z`. Only index.html and _headers were deployed.

Both https://loopcell.app and https://loopcell.pages.dev returned the exact approved 242,841-byte HTML with SHA-256 `5d4bc7c92209f3e6675f2c6ba34d796c4c7e09644ff2bf3fc9536b29aa7cc6ef`. The response script policy matches the approved hash and blocks script attributes. Embedded PNG/SVG favicons and About & FAQ are present. Audit and build-script URL probes returned the app fallback rather than private contents.

Live Chrome acceptance checks passed: all four sample videos ready and playing without media errors, Pause all and resume, About & FAQ opening at its named heading, and Got it closing the panel. The live panel was visually inspected. These checks use generated samples, not personal media; previous physical-device and account-audit limitations remain.
