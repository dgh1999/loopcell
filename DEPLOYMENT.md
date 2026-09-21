# Loopcell deployment and review

## Current state
Local release candidate only. The chosen repository strategy is **private for now**. Hosting proposal: Cloudflare Pages static site. No publication or uploads have taken place.

## Review before publication
1. Open `index.html` or the local preview, try samples, and test a few of your own representative clips.
2. The chosen name is **Loopcell** and intended domain is **loopcell.app**. This local package does not confirm domain registration, availability or trademark clearance.
3. Confirm the exact GitHub and Cloudflare destinations. Present loopcell.app registration and renewal pricing, term and final total for approval before payment.
4. Review `TEST-REPORT.md` and accept the remaining browser/device limitations.
5. Give fresh approval for the exact external actions: create/upload to a named private GitHub repository and deploy `site/` to a named public Cloudflare Pages project. Repository privacy and website visibility are separate choices.

## Prepared deployment route
- Create the approved private repository and push this package only. Never include local test fixtures, personal media, credentials or unrelated workspace files.
- Use a static Cloudflare Pages project. No framework or build command is needed; output directory is `site`.
- Keep Cloudflare Web Analytics and other script injection disabled. The app intentionally blocks outbound connections and remote scripts.
- No Functions, storage buckets or API keys are needed.
- Deploy to the provided Pages address initially or connect the approved custom domain. Check renewal price and final total before any domain purchase.
- After deployment, verify HTTPS, folder/file selection, samples, playback controls and network requests. Check no private Markdown documents are served.
- Keep a previous deployment available for rollback.

## Public payload
Only `site/index.html` and `site/_headers`. The HTML contains code, styling and generated samples. No private project plan, business notes, local file paths or test report is included in the public deployment payload.

## Promotion
Prepare a short sample-only demo and relevant community posts after final naming and site verification. Sending or posting any announcement requires a separate review of exact text, destination and time, followed by the user's explicit send/publish approval.
