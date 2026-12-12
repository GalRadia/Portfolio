# Project context (internal)

Background for anyone, human or agent, editing this portfolio: what each project is, where its
source lives, how it is built, and which numbers can be quoted. It is not shown on the site.
The site's copy lives in `lib/projects.ts` and `content/case-studies/*.mdx`. When the two
disagree with this file, the source repos are the tiebreaker.

## The site itself

- **Stack:** Next.js 16 (App Router, Turbopack), React 19, Tailwind v4 (tokens in
  `app/globals.css`), MDX through `@next/mdx`.
- **Design:** "Annual Report": white pages, navy text (`#0f1e3d`), one cobalt accent
  (`#1f4fd8`), Source Serif 4 for display and IBM Plex Sans for body.
- **History:** the earlier dark terminal design was retired in December 2026; `main` is the
  current design.
- **Moving parts:**
  - `lib/diagrams.ts` feeds `components/visuals/SystemDiagram.tsx`: an SVG architecture
    diagram where dots travel along each edge in order. Case studies render it through
    `<Pipeline slug="…" />`.
  - `components/usage/*Loop.tsx` are scripted, looping reenactments of each app, drawn in code
    with no recordings. Job-Hunt Focus uses its real `demo.gif` instead.
  - Their data comes from `lib/demo-data.ts` and `lib/scheduler-sim.ts`.
- **Honesty rules for copy:** every number on the site must trace to a source below. The
  scheduler animation is a toy simulation and is labelled as one; its percentage is never
  quoted.

## Cap2Cook

**Summary:** paste a recipe link (a site, Instagram or Facebook) and get a structured, cookable
recipe with a Cook Mode.

- **Live:** https://cap2cook.com (web) and an Android build.
- **Source:** `D:\Gal\Projects\Recipe-Saver`.
- **Stack:**
  - Frontend: Vite and React 19 plus Capacitor in `apps/web`, hosted on Vercel.
  - API: ASP.NET Core 10 in `dotnet/`, Clean Architecture.
  - Data: Supabase Postgres and storage.
- **Architecture:**
  1. The app sends the link to the API, which checks the JWT and a rate limit of 3 imports per
     user per hour (`Options.cs:116`).
  2. The URL guard allows only ports 80 and 443, blocks private ranges, and follows at most 5
     redirects by hand.
  3. Source detection matches on host suffix.
  4. The page is fetched over HTTP, falling back to headless Chrome through PuppeteerSharp on a
     403. The browser fetch times out after 45s.
  5. Extraction runs as tiers, cheapest first: JSON-LD, then the print page (200+ characters
     required), then Gemini Flash-Lite as the last resort (`gemini-3.5-flash-lite`,
     temperature 0). Ollama `llama3.2:3b` serves for local development.
  6. A preview opens in the editor, and nothing is saved until the user confirms.
- **UI copy:**
  - Import stages: "Opening the page", "Reading the page", "Pulling out the ingredients",
    "Assembling the recipe", "Finishing up".
  - Quota: "N of 3 imports left this hour".
  - Button: "Import recipe".
- **Numbers on the site:** 3 tiers before paying for an LLM; 3 of 3 identical runs on the
  pinned model; a 512 MB container with headless Chrome included. About 139 xUnit tests.
- **Open TODO:** real usage numbers, such as recipes saved, the share of imports each tier
  resolves, and Play Store installs.

## Receipto

**Summary:** photograph a receipt and get the items, prices, store and location extracted,
reviewed and saved, plus spending charts.

- **Live:** https://receipto-app.com
- **Source:**
  - `D:\Gal\Projects\receipto-analysis-service`: FastAPI on Cloud Run.
  - `D:\Gal\Projects\receipto-web`: React, Capacitor and Firebase.
  - The older `Receipto` and `Receipto-Backend` folders are prototypes, not the shipped app.
- **Architecture:**
  1. **Upload:** the app uploads the photo to the analysis API.
  2. **Guard and quotas:**
     - 10 scans per user per day, 300 per day globally, and a burst limit of 3 per 60s.
     - 60s timeout, a 10 MB upload limit, and Cloud Run capped at 3 instances.
  3. **Image prep:** GPS is read from EXIF before re-encoding, then the image is downscaled to
     1600px and saved as JPEG.
  4. **OCR hint:** Cloud Vision OCR runs as a hint only; the prompt says to trust the image
     over it.
  5. **Extraction:** Gemini Flash-Lite (`gemini-3.1-flash-lite`, temperature 0, 8192 tokens)
     uses a JSON schema generated from Pydantic, with one stricter retry on invalid JSON.
  6. **Location:** comes from EXIF GPS, or failing that, the geocoded printed address.
  7. **Review and save:** the draft opens in a review form and is saved to Firestore only on
     confirm.
- **UI copy:**
  - Main actions: "Scan receipt", "7 of 10 scans left today", "Analyzing…".
  - Review screen: "Review scanned receipt", "AI-extracted from your photo", "Double-check
    these fields".
  - Analytics tabs: Categories, Monthly, By day.
- **Numbers on the site:**
  - About 4s per receipt.
  - About $1.89 per 1,000 scans.
  - "2 min → 4s" compared with the self-hosted first version.
- **Conflict to resolve:** the case study says v1 was self-hosted Qwen on Ollama, but the
  `Receipto-Backend` prototype used Vision plus `gemini-1.5-flash`. Confirm which version the
  "2 min" refers to.
- **Open TODO:** run `eval_extraction.py` on the labelled set and publish per-field accuracy
  (store, date, total, items), with and without the OCR hint.

## Artificial Scheduler

**Summary:** a Linux daemon that predicts how long a new process will run and sets its nice
value before it competes for CPU. Built with Ziv Shamli.

- **Source:** `D:\Gal\Projects\Artificial_Scheduler`, also at
  https://github.com/galradia/Artificial_Scheduler
- **Stack:** Python, C, eBPF through BCC, XGBoost, scikit-learn K-means, pandas, SQLite,
  psutil.
- **Architecture:**
  1. **Observe:** eBPF hooks on the `sched:sched_process_exec` and
     `sched:sched_process_exit` tracepoints stream PIDs and names to a perf buffer.
  2. **Filter:** shells, coreutils and compilers are skipped.
  3. **Fingerprint:** ELF section sizes and psutil counters, 29 features in all.
  4. **Predict and classify:** XGBoost predicts the runtime, and K-means assigns 1 of 5
     classes.
  5. **Renice:** the nice value is set within the class's range.
  6. **Rebalance:** runs every 15s.
  7. **Record:** the exit handler logs the actual and predicted runtime to SQLite.
- **Class nice ranges:** 0: -5..-2, 1: -1..1, 2: -15..-11, 3: -19..-16, 4: -10..-6.
- **Log lines:** `[RENICE] Applied nice=-17 to PID …`, `[REBALANCE]`, `[EXIT]`.
- **Retraining:** disabled (commented out) in the source. The diagram calls it "offline
  retraining".
- **Numbers on the site:**
  - 82.7% of predictions within ±15%.
  - More than 5% lower average turnaround.
  - 5,149 recorded runs.
- **Open TODO:** describe how the 5% was measured (number of runs, workload mix,
  kernel or VM).

## Job-Hunt Focus

**Summary:** a Chrome extension that blocks distractions during focus sessions and tracks job
applications, with no server.

- **Store:** https://chromewebstore.google.com/detail/bjfgpakkikmnobjddimjhlaadmidboak
- **Code:** https://github.com/GalRadia/job-hunt-focus
- **Source:** `D:\Gal\Projects\chrom-extentions\job-hunt-focus`, version 0.5.0.
- **Stack:** TypeScript and Manifest V3 (`declarativeNetRequest`, `chrome.storage`,
  `chrome.alarms`). Tests use `node:test` and Puppeteer, run in GitHub Actions; publishing goes
  through Workload Identity Federation.
- **Architecture:**
  1. The popup starts a focus session.
  2. The service worker installs one block rule and sends blocked tabs to the blocked page.
  3. `chrome.alarms` drives the timer and the posting checks every 3 hours.
  4. The checks fetch up to 30 job postings without cookies to spot closed ones.
  5. Everything is stored in `chrome.storage`, and the tracker updates live.
- **Behaviour details:**
  - Defaults: 25/5-minute sessions and a daily goal of 5.
  - Shortcuts: Alt+Shift+S saves a job; Alt+Shift+F toggles focus.
  - Blocked-page line: "One more application beats one more scroll."
- **Tests:** 55 unit and 15 end-to-end.
- **Numbers on the site:** live on the Web Store; 0 servers, accounts or trackers; 1 click to
  save a job.
- **Open TODO:** install and active-user numbers from the Web Store dashboard.
