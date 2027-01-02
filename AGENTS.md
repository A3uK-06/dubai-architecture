<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Media & Performance Rules for Adding New Buildings

1. **Images Format & Size**:
   - All building images must be in `.webp` format and placed under `public/images/buildings/<slug>.webp`.
   - Never reference or commit raw multi-megabyte uncompressed photos. Target size is < 150 KB.
   - Any raw images in `public/images/` can be automatically processed via `npm run optimize:images` (also executes automatically on `npm run build` via `prebuild`).
   - **Real Photographs Only (Strictly No AI Generation)**: NEVER use `image-generator` (Nano Banana) or any AI image generation tool for buildings, districts, or real-world architectural objects. First search for real, verified photographs with a permissive license or commercial-use permission (e.g., Wikimedia Commons CC, Pexels, Unsplash). If none are suitable, fall back to real exterior photos from **Yandex Reviews / Maps** or **Google Reviews / Maps**. Only if no usable real exterior photo can be found in any of these sources, stop and ask the user to provide one.
   - **Strip All Image Metadata**: Before adding or committing any image to the repository, strip all embedded metadata (`EXIF`, `XMP`, `IPTC`, GPS, etc.) — e.g., by re-encoding with `sharp` without `.withMetadata()`. Verify zero metadata remains.
   - **Realistic Auto-Correction & Polish**: Before finalizing a building photo (especially user-contributed images from Maps/Reviews), inspect it visually and, when needed, apply subtle, realistic adjustments with `sharp` (white balance, contrast, highlights/shadows, natural saturation, and light sharpening) so the photo looks striking yet authentic, while staying under 150 KB.
   - **Remove Non-Organic Artifacts (Watermarks, Signatures & Border Lines)**: Always inspect every photo before adding/committing and remove any signatures, copyright watermarks, or top/bottom/side border lines that are not an organic part of the scene. Prefer clean cropping with `sharp`; when cropping would damage the composition, local generative fill/inpainting is explicitly allowed strictly for removing those artifacts (never for generating buildings from scratch).
2. **Next.js `<Image>` Rules**:
   - `priority` is STRICTLY reserved for the single LCP Hero image of a page.
   - Cards, related listings, and modals must omit `priority` and use native lazy loading.
   - Always supply responsive `sizes` attribute.
   - **Image `alt` Text (SEO & Accessibility)**:
     - Always use the localized helpers in `src/lib/imageAlt.ts` (`getBuildingImageAlt(name, district, lang)`, `getDistrictImageAlt(name, lang)`, `getQrCodeAlt(lang)`).
     - For any new image type, add a matching helper in `src/lib/imageAlt.ts` translated into all 10 site languages (`en`, `ru`, `ar`, `zh`, `de`, `fr`, `it`, `tr`, `hi`, `ur`).
     - Keep alts natural, specific, and concise (~50–90 chars, under 125 chars). Do not stuff height/metrics or repetitive keywords.
     - For purely decorative background images or icons next to visible text, use `alt=""` (no spaces).
3. **Fonts & Scripts**:
   - Fonts are self-hosted via `next/font/google`.
   - Heavy client tracking scripts (Clarity) use `strategy="lazyOnload"`.

## Git Workflow

- **Auto-Commit & Push**: After making any changes to the repository, automatically stage the modified files, create a commit with a clear, descriptive message, and **execute `git push origin main` yourself** before finishing your turn. NEVER leave unpushed commits or tell the user to run `git push`. Never stage or commit secrets/credentials (e.g., `.env*`, `4me/Контент план.xlsx` unless explicitly requested).
- **Verify Deploy Status After Push**: After every `git push origin main`, check the GitHub Actions run status yourself (via `gh run list` or the public API `https://api.github.com/repos/A3uK-06/dubai-architecture/actions/runs?per_page=3`). Never finish by assuming the deploy succeeded; report the actual status (`in_progress` / `success` / `failure`), and if a run failed, inspect and fix the cause right away.

## Communication & Links

- **Always Provide Direct, Clickable Links**: When giving instructions or referencing web pages (GitHub commits/actions, hosting dashboards, settings, etc.), always provide the exact final URL to the specific page rather than a root or generic URL. Never wrap URLs in backticks — always format them as clickable links (bare URL or `[label](url)`).
- **Direct Page Links After Adding Objects**: Whenever you add a new building or district to the site, always include the direct clickable URLs to the live pages (e.g., https://dubai-architecture.info/buildings/<slug>/ and https://dubai-architecture.info/ru/buildings/<slug>/) in your final summary so the user can immediately open and verify them.

## Full Localization & SEO/LLM Integration Rules

1. **100% 10-Language Translation**:
   - Every new building or district must be fully translated into all 10 site languages (`en`, `ru`, `ar`, `zh`, `de`, `fr`, `it`, `tr`, `hi`, `ur`) across `src/data/localizedContent.ts` and all technical spec dictionaries (`localizedFacadeSpecs.ts`, `localizedOperatingSpecs.ts`, `localizedVerticalTransportSpecs.ts`, `localizedWindStructuralSpecs.ts`, `localizedFoundationSpecs.ts`, etc.).
   - Only proper nouns (e.g., official building/developer/architect names) may remain untranslated when appropriate; all common nouns, descriptions, highlights, and technical specifications must be translated.
   - **Mandatory Per-Language Verification**: After adding any new page, inspect **every** language version (`en`, `ru`, `ar`, `zh`, `de`, `fr`, `it`, `tr`, `hi`, `ur`) — including verifying exact section matching (`LOCALIZED_BUILDINGS_RU/AR/ZH/DE/FR/IT/TR/HI/UR`) and scanning for any untranslated English/Russian fallback text (other than proper nouns). Fix all gaps before finishing.
2. **Complete SEO, AIO, LLM & Indexing Integration (New & Modified Pages)**:
   - Every time a **new page, section, building, district, developer, or comparison** is added — or an existing one is meaningfully updated — complete the full optimization checklist before finishing:
     - **Meta tags & structured data**: unique localized `<title>`, `<meta name="description">`, canonical URL, reciprocal `hreflang` across all 10 languages, OpenGraph/Twitter tags, and relevant JSON-LD schema.
     - **Images & `alt` text**: use localized helpers in `src/lib/imageAlt.ts` (all 10 languages, concise, natural, no keyword stuffing).
     - **Sitemap registration**: register the route/data source in `scripts/generate-sitemaps.mjs` and regenerate `public/sitemap*.xml` via `npx tsx scripts/generate-sitemaps.mjs`.
       - *Known GSC issue*: Google still fails to accept the root `sitemap.xml` index cleanly — always ensure each partitioned sub-sitemap (`sitemap-core.xml`, `sitemap-buildings.xml`, `sitemap-districts.xml`, `sitemap-developers.xml`) is independently valid, up to date, and includes all new URLs.
     - **AIO / LLM registration**: register new sections/data sources in `scripts/generate-llms-txt.mjs` and regenerate `public/llms.txt` and `public/llms-full.txt` via `npx tsx scripts/generate-llms-txt.mjs`.
     - **Indexing registration**: register new static routes in `staticFileRouteMap` and data-driven slug types in `loadCatalogSlugs()` + the diff handler of `scripts/push-indexing-api.mjs` (and run/offer `push-indexing-api.mjs` / `push-indexnow.mjs` when appropriate).
     - **Developer Portfolio Metrics & Cross-Links**: Every developer page (`/developers/<slug>/`) must display the standardized portfolio metrics block (on-time delivery rate, average net ROI, founding year, HQ, audited tower count) and clickable localized links to every district where that developer has audited buildings (`/districts/<districtSlug>/`).
     - **Site-Wide Localized Internal Linking (Buildings, Districts, Developers)**: Outside of headings (`h1`–`h6`), every mention of a building, district, or developer that already has a dedicated page MUST be rendered as a clickable localized internal link (`/buildings/<slug>/`, `/districts/<slug>/`, `/developers/<slug>/` via `localeHref(...)`) across all 10 languages. When an entity is planned but its page does not exist yet, record its planned future path (do not ship broken 404 links) and link all existing mentions across the site as soon as the entity page is added.
     - **CTR-Focused Titles & Descriptions**: Whenever adding or updating building, district, or developer pages, include concrete reference facts in `<title>` / `<meta description>` (e.g., year `2027`, height in meters, ROI / service charge range, floor plans / engineering audit) while staying encyclopedic and concise.
   - **Encyclopedic Quality (Anti-Thin-Content / Anti-Slop)**:
     - Dubai Architecture is an **independent encyclopedic architectural archive**, NOT a sales funnel or brokerage site.
     - Never clutter pages with aggressive CTAs, keyword stuffing, repetitive boilerplate, or generic AI-generated filler. Search engines and AI systems must perceive every page as factual, high-signal reference documentation rather than a thin affiliate bridge or generated spam.
