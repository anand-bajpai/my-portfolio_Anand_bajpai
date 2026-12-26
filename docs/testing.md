# Verification · 26 December 2026

## Signal loop and project order

WebKitGTK rendered the loop with WebGL enabled and disabled. Both paths were checked at 1360, 820, 390 and 320 CSS pixels. The checks covered movement without pointer input, pause, resume, opening the menu, offscreen suspension, reduced motion and the project sequence. The gallery and the case-study navigation share the same ordered list as the PDF generator.

## Individual project update

The exported site includes five case studies. The build, type checking, lint, five FastAPI tests and five HTTP checks passed. The HTTP checks used the export and standalone function on a local server. Both assistant implementations returned case links for the individual project question. The updated PDF fits one A4 page.

The two new public Vercel homepages returned HTTP 200. Screenshots came from their public frontends rendered in WebKit. No account was created and no booking, payment or order was submitted.

## Original migration checks

| Area | Check and result |
| --- | --- |
| Production | Node 24.24, Next.js 16.5.3, type generation, strict TypeScript, Oxlint and the production build completed. Home and all three case pages were generated. |
| Assistant | Four Python test methods cover eleven supported prompts, eight unsupported prompts, input validation, health, and simulated valid and invalid model output. The installed Starlette test client issued an HTTPX deprecation warning. |
| HTTP integration | Four further Python tests passed against running Next and FastAPI servers. They checked pre-rendered content, project assets, PDF signature, three case pages, a missing case, live links to cited sections and request validation. |
| Responsive behavior | Local WebKitGTK on a virtual display. The home page and all three cases fit the document width at 1360 × 850, 820 × 1180, 390 × 844 and 320 × 690. A supplementary homepage check used 1024 × 768. |
| Creative view | The WebGL2 surface rendered, turned and paused. An early resize while paused cleared the scene. Switching to demand rendering fixed it. With WebGL disabled the poster remained visible and the links still worked. |
| Navigation | Checked menu focus, Tab and Escape, work hash, gallery buttons, keyboard arrows, case links, browser Back, direct case visits and mode persistence through a reload. |
| Accessibility | With reduced motion enabled, WebKit reported a matching media query, no scene canvas and automatic scroll behavior. Verified that dialog focus returned to the trigger, including after an assistant failure. |
| End to end | Asked the assistant about internships and projects through the UI. Checked source links and navigation. Stopping the API produced a recoverable error and an available retry button. |
| Build size | The directly referenced home scripts sum to about 226 KiB when gzipped separately. The largest deferred JS file is about 233 KiB gzipped. It was absent from the initial script list. The two local font files total about 46 KiB. The 1152-pixel poster is about 186 KiB. |

## Coverage limits

- WebKit tests used viewport sizes on a Linux virtual display. They do not establish physical phone or tablet behavior, battery use, production frame rate or field Core Web Vitals. The estimates above exclude runtime-loaded code and are not a Lighthouse score.
- Chromium checks are included and were discovered with `playwright test --list`. The matching browser binary was unavailable, so they were not run. The actual interactive checks used the installed WebKit engine, native keyboard events and DOM interactions.
- The optional model adapter was tested with local simulated responses. No live provider, embedding model or ChromaDB instance was used. The default lexical retrieval service ran end to end and requires no credentials.
- The original migration checks covered local builds. They excluded live third-party integrations.
- [Reference coverage and the comparison](experience.md) distinguish the inaccessible parts of Arkon from original design choices.
