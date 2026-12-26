# Anand Bajpai · Engineering in Motion

The existing React portfolio migrated from Vite to Next.js App Router. The homepage, project case studies and professional data live in this repository. A companion Python service powers Ask Anand AI.

[Reference audit, interaction plan and before/after comparison](docs/experience.md) · [Verification notes](docs/testing.md) · [Public resume](public/Anand_Bajpai_Resume.pdf)

## Local development

Tested with Node 24 and Python 3.12. From the repository root, start the assistant in one terminal.

```sh
python -m venv .venv
```

On Windows PowerShell, activate with `& .\.venv\Scripts\Activate.ps1`. In a POSIX shell, use `source .venv/bin/activate`.

```sh
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

In another terminal, start the website.

```sh
npm ci
npm run dev
```

Open [localhost](http://localhost:3000). The Next server proxies POST requests from `/api/ask` to FastAPI at `/ask`. An offline service displays a retry action and portfolio links. The rest of the site works independently.

## Production

Use a Next-capable Node host with `npm ci`, `npm run build` and `npm start`. Remove any previous Vite `dist` publish override. A static export alone will not run the assistant proxy. Deploy FastAPI separately with the repository root available so it can read the shared JSON. Bind the Python service to the host's assigned port and set the server-side `ASSISTANT_URL` to its origin. Keep credentials out of client environment variables. Configure traffic limits at the ingress before exposing a paid model to visitors.

## Content and evidence

- Edit [portfolio.json](src/data/portfolio.json) to update the two modes, cases and evidence index. Rebuild Next and restart FastAPI after changes. Regenerate the PDF with `python backend/resume.py` in an environment with ReportLab installed. The generator checks for overflow.
- Anand identified Bajpai Amul Distributor and Kaam Setu as individual projects. Screenshots show the public shop login, registration and home services screens. The descriptions use the [delivery billing service](https://github.com/anand-bajpai/bajpai_amul/blob/f6c4e33bd62dcfc0aac6595da1a64cf90048c0f2/backend/services/billingService.js) and the [booking model](https://github.com/anand-bajpai/KAAM-SETU/blob/ffa1f75b92f87638fbac8fac637818606162f902/backend/src/models/Booking.js). No account, customer or transaction data is included.
- The NCA case uses course catalogue and verification screenshots from the repository's public frontend build. The scope describes the code paths separately from internship contributions. The external demo URL came from Anand and was not revalidated during the local tests.
- The Ask Anand case shows the running local assistant. Order Karo uses the project's rider artwork. The remaining repositories have source links without assumed features or fabricated screens.
- Availability and the dates are based on Anand's supplied professional details. Conflicting grades and older activity claims are omitted. This public resume omits the phone number.
- The assistant source link targets the backend on the default branch.

## Netlify deployment

The Netlify build sets `PORTFOLIO_EXPORT=true` and publishes the pre-rendered `out` directory. The homepage, project pages and PDF are static. A standalone Netlify Function at `/api/ask` uses the same handler as Next.js. Deploy through Git to include the function. Running `npm run build` without the flag still produces the normal Node application.

In production when `ASSISTANT_URL` is unset, the shared handler answers a limited set of questions directly from the same public JSON. This path returns `method=portfolio` for supported questions. It has no language model. Setting `ASSISTANT_URL` switches the route to FastAPI. For a local production test of FastAPI, set it to `http://127.0.0.1:8000` before `npm start`. Development defaults to that origin.

## Retrieval and generation

The Python service builds a small in-memory index of public records, uses lexical scoring, aliases and project stack matching, and returns local links with the answer. With no model configured, it composes answers deterministically from the matched records. It does not download embeddings or require a vector database. Questions outside the supported scope may have no match. Keyword matching can also return a related but incomplete passage.

Optional model mode uses server-side `LLM_BASE_URL` (an OpenAI-compatible base ending in `/v1`), `LLM_MODEL` and, if needed, `LLM_API_KEY`. Enabling this sends the question and retrieved sentences to the configured endpoint. The model generates an extractive answer. Every sentence must match the supplied evidence and every source index must be valid. The server creates all URLs. Invalid output or service errors fall back to local composition. The service stores no chat history.

## Motion and accessibility

- The server sends the name, contact actions, work and a static render. React Three Fiber loads after a WebGL capability check in Creative mode. A closed tube and custom GLSL lighting create the signal loop. Thirteen technology and AI tool names move along the orange ridges. A four-point star marks ChatGPT, Claude and Gemini. On small screens the labels fade sooner at bends to give the text more room. A route projected at build time keeps the same movement available without WebGL. The fallback renderer and 3D scene share one clock and pause control. Drag with a mouse or use Rotate and Pause. The render loop switches to demand mode when paused, outside the viewport, behind a modal or in a hidden tab.
- The macroscopic form and static poster use the same geometry. Pixel ratio is capped at 1.5. Reduced motion, low reported hardware resources, data saving and a failed context use the poster. Recruiter mode removes the scene.
- GSAP SplitText and ScrollTrigger handle letter masks, parallax, clips and diagram lines. Motion handles the assistant trigger. CSS handles short route entrances and simple hover feedback. Native scroll and snap keep anchors and keyboard behavior. No global scroll interception, Lenis or Flip is needed for these layouts.
- The two modes use local storage when available. Native dialogs handle modal focus and Escape. The cursor label augments the browser pointer on fine devices.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
python -m unittest backend.test_main -v
```

With both servers running on the default ports, run `python tests/check_build.py -v`. For environments with a matching Playwright Chromium installation, `npm test` runs the browser suite. It can start the production servers itself after a build if the Python environment is active.
