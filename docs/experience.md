# Engineering in Motion · interaction audit and adaptation plan

## Scope and evidence

Reference [Arkon Digital](https://arkon.digital/). Baseline [Anand's deployed site](https://anandbajpaye.netlify.app/) and [source revision e23d362](https://github.com/anand-bajpai/my-portfolio_Anand_bajpai/tree/e23d362856a033c8f0d8fe095c88999b98fa371c). Checked 26 December 2026.

Chrome at 1363 × 936 received HTTP 200 and the document title. With WebGL disabled the viewport remained black. The renderer reported a Three.js context creation failure. Pointer movement, a wheel scroll and Tab exposed no controls or text. The document contained zero links, buttons or canvases at that point. This is one specific failure path. It tells us nothing about typical load times or frame rates. A server-rendered portfolio, immediately actionable HTML and a pre-rendered image are the priority.

[Franky Hung's design retrospective](https://franky-arkon-digital.medium.com/building-my-personal-three-js-portfolio-9941c1477673) and [the original launch discussion](https://discourse.threejs.org/t/my-new-personal-portfolio-website/72310) describe the 2024 design. These historical sources support a shader-led focal point, slight camera movement and continuity from loading to the scene. They cannot establish current behavior. No reference code, media, type files or marks are used.

## Before and proposed changes

The baseline is a Vite single page. Its dark grid, mint text, small numbered links, mock API response and repeated cards give every project similar weight. I followed the work anchor and reviewed the sections in the rendered page. There are twelve entries, several inactive demos, two inferred descriptions, an ongoing internship that finished in August and no resume action. The source rotates a wireframe shape with floating blocks. There is no existing Next application or assistant service on the original branch.

| Area and trigger | Evidence and behavior | Likely technique or design hypothesis | Adaptation |
| --- | --- | --- | --- |
| Initial request | Observed blank reference when WebGL failed. Historical discussion describes loader becoming the object. | Scene startup may precede UI mounting. | Render indexable HTML first. Keep an original AB mark in the header, loading view, transitions and footer. Crossfade an identical static render into the live geometry. |
| Identity and hero | Anand's current headline splits a sentence across several lines. | A two-line name gives a clearer visual hierarchy. | Warm neutral paper, charcoal type, orange signal, one very large name, two role lines and immediate work and resume actions. |
| Focal object | Author describes a custom shader. | Material shading with an animated parameter can imply flow without simulating particles. | A continuous ribbed cable loop represents a connected system. Highlight a moving signal and let visitors turn and pause it. |
| Pointer and hover | Launch discussion mentions small camera shifts. | Interpolation can soften pointer motion. | Small lighting and rotation changes. Context labels on fine pointers retain the native cursor. |
| Scroll and depth | Baseline jumps to section hashes and reveals content on scroll. | Native anchors with isolated scroll effects. | ScrollTrigger controls layers, lettering, diagram lines and clipped images. No intercepted wheel events. Preserve existing fragment names. |
| Navigation | Baseline has five compact links. | Native modal plus normal links. | Sticky mode control, large menu, keyboard focus return and Escape. Keep a route to the resume and a preview of the work. |
| Work and images | Mostly disabled demo actions on baseline. | Horizontal scroll snapping, deliberate controls and a separate reading route. | Capture the projects themselves. Provide source links and show only verified demos. Stack work vertically on smaller screens. |
| Case transitions | No baseline case routes. | Stable header plus short entry animation. | Dedicated project URLs with problem, decision, flow, evidence and scope. Support Back and direct visits. |
| Recruiter workflow | Original profile copy repeats and lacks direct resume access. | Two presentations of shared data. | Compact mode suppresses decorative motion. The same data drives both layouts, search, resume and case studies. |
| Ask Anand | No baseline assistant. | Retrieval over small, curated, attributable records. | Same-origin Next route to FastAPI. Cite real sections, use a bounded response, decline unknown facts and provide recovery. |
| Footer | Existing mail, phone and social links. | Large scale change and a single contact landmark. | Use an oversized closing line, direct public channels, availability, resume and return link. |
| Resource budget | A blank 3D area appeared on the existing site in the first browser. | A GPU path can fail at startup or during drawing. | Lazy client module, bounded DPR, tab and visibility gates, a static render on weaker devices, no blocking intro. |

Each implementation idea in this table is a proposal for Anand. It is not a claim about which library powers any reference interaction.

## Browser coverage for the reference

The local WebKit attempt ended on “Unacceptable TLS certificate” at 1360 × 850, 820 × 1180 and 390 × 844. Those are viewport checks on an error page, not inspections of the design. In addition to the disabled-WebGL test above, this leaves the live reference typography, transitions, controls, project navigation, responsive layout, hover states, footer, animation timings and GPU performance unverified. No bypass was used. The adaptation table derives these decisions from the requested experience and the existing portfolio.

## Before and after on the feature branch

| Baseline | Implemented result |
| --- | --- |
| Vite root and one client-rendered page | Next.js App Router with a server-rendered home, five prebuilt case URLs, metadata and a server-side assistant endpoint |
| Dark grid, small wordmark, simulated API timing | Original AB mark, locally hosted type, two-line name, restrained orange accents and a physical cable loop with moving signals |
| One layout and a missing resume shortcut | Persistent recruiter view, direct contact and a one-page PDF in both views |
| Animated wireframe and a blank panel when WebGL fails | Matching static render with capability detection, interactive rotation, pausing and context-loss recovery to the poster |
| Twelve similar entries with mostly unavailable demos | Five cases and ten additional source links. Amul and Kaam Setu open the gallery with original project screens. NCA and Ask Anand use application screenshots. The Order Karo feature uses the repository’s illustration. |
| A list of project descriptions | Problem, technical decision, annotated workflow, project scope, source and next case |
| Stale employment dates and contradictory academic scores | Completed experience periods and a degree without disputed marks |
| No assistant on the original branch | Cited answers, unsupported-question handling, a retry path and links to the underlying portfolio evidence |

### Interaction choices

- The initial character reveal is capped to a short entry window. The links are usable throughout. The menu staggers links by 40 ms and page entrances take 420 ms. These values are original design decisions.
- Wide layouts have a scrollable gallery with a five-name project index, arrow buttons and keyboard controls. At 960 CSS pixels and below the same articles stack vertically with links to jump to each one. Compact mode presents links and descriptions without image panels.
- A pointer can turn the object around its vertical axis. The normal pointer stays visible. Project previews respond to the pointer with perspective tilt. The only shader surface is the engineering object.
- The footer closes with a large invitation and direct contact options. The assistant opens on demand and links visitors back to sections of the same site.
