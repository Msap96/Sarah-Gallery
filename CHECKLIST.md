# Sarah Gallery — Launch checklist and progress

Updated December 6, 2026. Active scope; CHECKLIST.history.md preserves previous notes.

Current position: the December 1 mobile/readiness fixes are pushed and verified on https://sarah-gallery.vercel.app/. Marc confirmed the status-bar fix on his physical iPhone running iOS 27.2.1; section 6 records the evidence. Production hosting/account configuration and real inquiry delivery remain unfinished. The private editor is explicitly deferred until the current gallery is ready.

## Working agreement

Implement each task, run its acceptance checks, record evidence, then move to the next task. Local implementation and live activation have separate gates. Keep Sarah's visual direction; leave content decisions open.

## Already verified in the audit

- [x] Strict TypeScript and production build pass.
- [x] Ten original photos regenerate; nine artwork routes, filtering, additional images and local 404 work.
- [x] Local mobile menu, dialog Escape and focus restoration work.
- [x] Recorded staging URL is older; unknown URLs render a blank page there.
- [x] Confirmed mailto/address-flow, direct-link Back, form-label and carousel-control issues.

## 1. Reproducible builds and deployment preparation — LOCAL CHECKS PASSED

Scope: complete source package, patched dependencies, CI, content/image checks, Cloudflare routing and security headers. Local Git preservation; push/deployment is separately gated.

- [x] Update dependencies/lockfile and audit again.
- [x] Add CI and supported Node version.
- [x] Validate artwork metadata and generated images during builds.
- [x] Prepare Cloudflare config, SPA fallback and security headers.
- [x] Verify build and local Worker packaging.
- [x] Preserve complete source in Git.
- [x] Refresh existing Vercel staging and verify navigation/routes/headers.
- [ ] Activate production Cloudflare hosting and inquiry service — needs selected account/domain/email configuration.

## 2. Navigation and accessibility — LOCAL CHECKS PASSED

- [x] Artwork Back always returns to the gallery.
- [x] Carousel touch targets, pause and reduced-motion behavior.
- [x] Mobile menu Escape and focus restoration.
- [x] Browser-check desktop/narrow layouts and keyboard behavior.

## 3. Reliable inquiries — LOCAL CHECKS PASSED

Scope: one inquiry flow, no address/payment collection; server validation, spam protection, provider acceptance, explicit UI states and input retention after failure.

- [x] Replace purchase/mailto forms with one labeled form.
- [x] Same-origin API, validation, honeypot, rate limit, provider timeout/errors.
- [x] Automated valid/invalid/spam/unconfigured/provider-failure tests with mocked provider.
- [x] Browser-test validation, errors, retry, retained input and success.
- [ ] Verify sender domain/secrets/recipient and real delivery/replies — needs account/domain/inbox setup.

## 4. Publishing workflow and launch metadata — LOCAL PREPARATION CHECKS PASSED

- [x] Document/validate adding artwork and photos.
- [x] Use shared artist data consistently.
- [x] Configurable final URL, sitemap, social previews and page titles.
- [x] Define private editor acceptance: upload, image processing, drafts, preview, publish, sold status and backup/restore.
- [x] Show whole photos; restrict scale preview to verified photos/dimensions; remove unconfirmed shipping claim.
- [x] Add full-screen artwork browsing and zoom, two detail views, and two original wall photos. The production build passed and Marc confirmed that the Pond Lady wall photo and New York skyline detail looked good on his iPhone in the HTTPS preview.
- [ ] Implement authenticated editor after gallery launch and ownership/backend decision — explicitly deferred by Marc.

## 5. Sarah approval and public launch — WAITING

- [x] Record Sarah's approval of the artwork info and her updates for Selected Work VII and Flor Primera.
- [ ] Confirm Selected Work VII is 44 inches wide by 64 inches tall and collect the prices and currency for available works.
- [x] Receive Sarah's selected bio photos — three supplied December 1.
- [x] Add Sarah's supplied bio, confirmed Instagram handle, public email, and shipping wording.
- [x] Confirm the inquiry inbox and preferred domain name. Sarah chose her Gmail inbox and sarahsandiagallery.com.
- [ ] Confirm account ownership and budget, then register the domain.
- [ ] Connect the selected Cloudflare account and verified email provider; set final SITE_URL and secrets.
- [ ] Sarah reviews the bio photos and refreshed staging.
- [ ] Real delivery/replies, final-domain headers/routes/previews, Instagram on a real phone.
- [ ] Account handover, rollback/backups/renewal contacts; public launch and Instagram link.

## 6. December 1 mobile and readiness audit — FIXES DEPLOYED; IPHONE STATUS-BAR CONFIRMED

- [x] Header: opaque surface, iPhone safe-area spacing and matching content offset; browser toolbar-aware hero height.
- [x] Mobile menu: fix zero-height backdrop caused by header filtering; outside tap, scroll lock and 44px controls checked at 390px.
- [x] Patch dependency advisories and rerun full checks — zero reported vulnerabilities; eight automated tests pass; Worker dry-run passes.
- [x] Improve mobile dialog/input and gallery controls: 44px targets, 16px fields, safe-area-aware scrollable dialog and selected-filter semantics.
- [x] Improve muted text contrast: small labels 3.63:1 → 5.10:1; footer/status text 2.30:1 → 5.10:1 against the page background. This is not a complete accessibility certification.
- [x] Prepare direct-link metadata routing and real HTTP 404 responses; verify 12 page routes and missing-page responses in the actual local Worker.
- [x] Check all nine artwork routes, three bio photos, four available works, keyboard controls and 320×568 / 390×844 / 844×390 / 1280×800 layouts.
- [x] Fix tall-artwork overlap with Back to Gallery on small phones; preserve image proportions and reserve navigation space.
- [x] Publish tested fixes and verify deployed routes/headers — implementation 95b7d59; GitHub validation and Vercel deployment succeeded.
- [x] Resolve status-bar bleed on Marc's iPhone running iOS 27.2.1 — Marc confirmed the clock/battery area stays solid after opening the fresh follow-up link and scrolling.
- [x] Verify contained page scrolling, route scroll resets, keyboard scrolling, menu/dialog locks and footer reachability locally.
- [x] Publish the contained-scroll follow-up and verify the deployed scroll structure — d7c9985; CI and Vercel deployment succeeded.

## Validation log

- December 1 physical confirmation: Marc tested the contained-scroll follow-up on his iPhone running iOS 27.2.1 and replied, "Yes, the status-bar area stays solid." This closes the reported status-bar bleed issue. The confirmation covers scrolling/status-bar rendering; it does not establish results for the native keyboard, pull-to-refresh or status-bar tap-to-top gestures.

- December 1 contained-scroll deployment: d7c9985 passed [GitHub validation](https://github.com/Msap96/Sarah-Gallery/actions/runs/46697695880) in 3m10s and Vercel deployment succeeded. Live browser verifies body scrolling at 545px while window.scrollY stays 0, route reset to 0, a fixed opaque header at top 0, grain below the header, and unchanged background scroll while the mobile menu is locked. No browser console errors. A fresh [iOS 27.2.1 test link](https://sarah-gallery.vercel.app/?v=ios2721-scroll2) is provided to Marc; native status-bar confirmation remains pending.

- December 1 physical feedback: Marc's iPhone running iOS 27.2.1 still shows artwork behind the clock/battery above the header. The initial safe-area change did not resolve this device-level behavior; prior desktop/responsive checks were insufficient to confirm it. Follow-up contains scrolling in a viewport-sized body, leaves the document stationary and places the decorative grain below the header. Route scroll reset now targets the actual scroller. Native pull-to-refresh/status-bar tap-to-top behavior can differ with contained scrolling; real-device confirmation remains required. Background-extension behavior is documented by a [WebKit engineer](https://bugs.webkit.org/show_bug.cgi?id=301756#c2), and related navigation regressions are tracked in [WebKit 305546](https://bugs.webkit.org/show_bug.cgi?id=305546). These sources support the mechanism, not a claim of an exact iOS 27.2.1 reproduction here.
- December 1 contained-scroll local verification: Page Down/End scroll the focusable body while window.scrollY stays 0. At 320×568, 844×390 and 1280×800 the footer is reachable, the header remains at top 0 and horizontal overflow is absent. SPA links and browser Back reset body scrolling to 0. Menu and dialog keyboard checks leave body scroll unchanged while locked, restore overflow afterwards, and restore dialog-trigger focus. Print styles release the fixed-body layout. Physical iOS 27.2.1 status-bar, keyboard and browser-gesture behavior remain pending.

- December 1 remote audit verification: implementation 95b7d59 passed [GitHub validation](https://github.com/Msap96/Sarah-Gallery/actions/runs/46691490534) in 3m34s and Vercel deployment completed successfully. Public HTTP checks verify all 12 normal routes, artwork/bio-specific previews and canonical URLs, security headers, preview robots rules, and two custom 404 responses. Live 390px browser check confirms the scrolled header remains opaque at top 0, covers the page, and has no filter; the menu backdrop is 763px high with 44px links. No unexpected browser console errors. Physical Safari status-bar/toolbar behavior remains unverified until Marc rechecks his iPhone.

- December 1 readiness audit: npm run check passes (build, strict TypeScript, existing inquiry/metadata tests and nine-artwork/thirteen-image validation). Compatible updates: React Router 8.5.3, Sharp 0.35.5, Vite 8.4.0, Wrangler 4.170.0; npm audit reports zero vulnerabilities after six flagged packages were patched. Worker packaging passes.
- December 1 mobile evidence: the filtered header caused its fixed menu backdrop to have height 0px; removing the filter restores a 763px backdrop at a 390×844 viewport. Header now has an opaque surface, explicit safe-area padding and a shared height for page/hero offsets. After scrolling, its top stays at 0 and hit testing confirms it covers the page. Notch/status-bar behavior still requires a physical iPhone check. Implementation follows [WebKit safe-area guidance](https://webkit.org/blog/7929/designing-websites-for-iphone-x/).
- December 1 functional evidence: all artwork routes render the expected titles and availability controls; gallery filtering returns four available works. Dialog validation, Tab/Shift-Tab wrap, Escape/focus restoration, short-landscape scrolling and retention after a real local 503 pass. The Worker had no email credentials; no real email was sent. Native iPhone keyboard/toolbar behavior and live inbox delivery are not verified here.
- December 1 routing evidence: the deployed /about response originally contained homepage title/canonical/image despite the client-side page looking correct. Clean HTML routing replaces the catch-all homepage rewrite. A generated noindex 404.html is excluded from the sitemap; all 12 normal routes and both missing-page examples return expected metadata/status codes in the local Worker. Production-origin metadata generation also passes, then the local build was restored to preview/noindex. See [Vercel clean URLs](https://vercel.com/docs/project-configuration/vercel-json#cleanurls) and [Cloudflare custom 404 behavior](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

- December 1 bio photos: added all three supplied photos to the existing responsive-image pipeline. Museum portrait replaces the artwork placeholder; outdoor portraits appear below the bio with full compositions preserved. Added descriptive alternative text, eager main portrait and lazy supporting photos; about-page metadata uses the portrait. npm run check passes for nine artworks and thirteen image families. Browser checks at desktop and 390px phone width confirm all three photos load, native proportions are preserved, no horizontal overflow and no console errors. Existing hosting/email/editor launch gates are unchanged.

- October 1 audit: local build/typecheck, original-image regeneration and artwork routes pass. Inherited functionality, not new remediation.

- October 1 task 1: build, strict TypeScript and build-content verification pass; npm audit reports zero vulnerabilities. CI is configured; its remote run awaits push.
- October 1 task 1: Wrangler dry-run passed (74 static files, SPA fallback and rate-limit binding); no remote deployment performed.
- October 1 task 2: build/typecheck/content checks pass. Browser verifies direct artwork → gallery navigation, pause/play and manual slides, 44×44 controls, narrow-menu Escape and focus restoration. Reduced-motion rotation guard implemented; physical device/OS setting check remains a launch gate.
- October 1 task 3: six inquiry test groups pass (including ten invalid inputs); build/typecheck/content verification pass. Local Cloudflare runtime returns clear 503 with no credentials. Browser mock-provider test verifies failure retention, retry, success and Done/focus return. No real email sent.
- October 1 task 4: full npm run check passes (production build, strict TypeScript, inquiry/metadata tests, nine artwork entries and ten image families). Production-origin/indexability and repeated preview/noindex generation pass. Worker dry-run packages 88 assets. Browser verifies route titles/artwork previews, full-photo cards and hidden unverified scale controls. Private editor acceptance is documented, not implemented.
- October 1 account checks: GitHub repository access includes read/write/admin; no push performed. Wrangler whoami reports no authenticated Cloudflare account. No remote deployment or live inbox verification performed.
- October 1 subsequent push: four implementation commits pushed to main (74f9785). [GitHub validation](https://github.com/Msap96/Sarah-Gallery/actions/runs/36929835844) passed, including cold image generation, build, TypeScript, tests, content verification and Worker dry-run. Existing Vercel automatic deployment succeeded; browser confirms nine works, artwork page, Back to Gallery and missing-page screen. HTTPS responses include expected security headers; robots.txt blocks preview indexing. The Vercel staging deployment does not activate the Cloudflare inquiry API or verify live delivery.
