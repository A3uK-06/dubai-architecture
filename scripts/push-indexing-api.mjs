#!/usr/bin/env node

/**
 * Smart Google Indexing API Automation
 *
 * Supports two production modes so we NEVER spam Google with unchanged pages:
 *
 * 1. `--mode diff` (used on `push` to `main`):
 *    Parses `git diff` between `--base` (default HEAD~1) and `--head` (default HEAD)
 *    to detect ONLY newly added or meaningfully modified pages (buildings, districts,
 *    developers, or static routes) across all 10 languages. Commits touching Excel,
 *    docs, CI, or analytics send 0 Indexing API requests.
 *
 * 2. `--mode unindexed` (used on daily `schedule` / `workflow_dispatch`):
 *    Checks sitemap URLs against the Google Search Console URL Inspection API
 *    and dispatches `URL_UPDATED` ONLY for pages that are NOT yet indexed
 *    (`verdict !== "PASS"`) and haven't been crawled in the last 4 days.
 *    Once all site pages are indexed, this automatically sends 0 requests.
 *
 * Optional flags:
 *   --batch <N>     Manual override to inspect/push a specific 195-URL batch
 *   --base <rev>    Git base ref for diff mode (default: HEAD~1)
 *   --head <rev>    Git head ref for diff mode (default: HEAD)
 *   --dry-run       Inspect and print target URLs without publishing
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execSync } from "node:child_process";

const DAILY_QUOTA_LIMIT = 195; // Google limit is 200/day. 195 leaves a safe margin.
const RECENT_CRAWL_COOLDOWN_DAYS = 4;
const INSPECT_CONCURRENCY = 5;
const BASE_URL = "https://dubai-architecture.info";
const LANG_CODES = ["en", "ru", "ar", "hi", "zh", "de", "fr", "ur", "it", "tr"];

function getArgValue(flag, fallback = null) {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) {
    return process.argv[idx + 1];
  }
  return fallback;
}

function loadCredentials() {
  if (process.env.GOOGLE_INDEXING_KEY) {
    const raw = process.env.GOOGLE_INDEXING_KEY.trim();
    try {
      if (raw.startsWith("{")) {
        return JSON.parse(raw);
      }
      const decoded = Buffer.from(raw, "base64").toString("utf8");
      return JSON.parse(decoded);
    } catch (e) {
      console.warn("⚠️ Failed to parse GOOGLE_INDEXING_KEY environment variable:", e.message);
    }
  }

  const candidateFiles = [
    "service_account.json",
    "google-indexing-credentials.json",
    "scripts/service_account.json",
  ];

  for (const filename of candidateFiles) {
    const fullPath = path.resolve(process.cwd(), filename);
    if (fs.existsSync(fullPath)) {
      try {
        const content = fs.readFileSync(fullPath, "utf8");
        return JSON.parse(content);
      } catch (e) {
        console.warn(`⚠️ Failed to parse ${filename}:`, e.message);
      }
    }
  }

  return null;
}

function createJwt(clientEmail, privateKey, scopes) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const payload = {
    iss: clientEmail,
    scope: scopes.join(" "),
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const b64Header = Buffer.from(JSON.stringify(header)).toString("base64url");
  const b64Payload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signInput = `${b64Header}.${b64Payload}`;

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signInput);
  const signature = signer.sign(privateKey, "base64url");

  return `${signInput}.${signature}`;
}

async function getAccessToken(clientEmail, privateKey) {
  const scopes = [
    "https://www.googleapis.com/auth/indexing",
    "https://www.googleapis.com/auth/webmasters.readonly",
  ];
  const jwt = createJwt(clientEmail, privateKey, scopes);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google OAuth error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  return data.access_token;
}

function computeUrlPriorityScore(url) {
  const clean = url.replace(BASE_URL, "");

  if (clean === "/" || clean === "") return 1000;
  if (/^\/(ru|ar|hi|zh|de|fr|ur|it|tr)\/?$/.test(clean)) return 950;

  if (clean.includes("/quiz")) return 920;
  if (clean.includes("/calculator")) return 900;
  if (clean.includes("/golden-visa")) return 890;
  if (clean.includes("/developers") && !clean.match(/\/developers\/[^/]+/)) return 880;
  if (clean.includes("/buildings") && !clean.match(/\/buildings\/[^/]+/)) return 870;
  if (clean.includes("/districts") && !clean.match(/\/districts\/[^/]+/)) return 860;

  const iconicTowers = [
    "burj-khalifa",
    "gevora-hotel",
    "rose-rayhaan-by-rotana",
    "rolex-tower",
    "al-yaqoub-tower",
    "maze-tower",
    "23-marina",
    "elite-residence",
    "jw-marriott-marquis",
    "serenia-living",
    "ellington-beach-house",
    "orla-by-omniyat",
    "burj-azizi",
    "tiger-sky-tower",
    "six-senses-residences-dubai-marina",
    "bulgari-lighthouse",
    "como-residences",
    "armani-beach-residences",
    "the-alba-by-omniyat",
    "palm-flower",
    "baccarat-residences",
    "emirates-towers",
    "burj-al-arab",
    "cayan-tower",
    "marina-101",
    "princess-tower",
    "address-downtown",
    "al-hikma-tower",
    "al-yaqoub-tower",
    "maze-tower",
    "23-marina",
    "elite-residence",
    "damac-heights",
    "marina-gate",
    "ocean-heights",
    "the-torch",
    "burj-crown",
    "forte-towers",
    "grande-downtown",
    "the-lana-residences",
    "peninsula-five",
    "regalia-by-deyaar",
    "d1-tower",
    "rose-rayhaan",
  ];
  for (const tower of iconicTowers) {
    if (clean.includes(`/buildings/${tower}`)) return 700;
  }

  const primeDistricts = ["downtown-dubai", "dubai-marina", "palm-jumeirah", "business-bay", "difc"];
  for (const dist of primeDistricts) {
    if (clean.includes(`/districts/${dist}`)) return 600;
  }

  const topDevs = ["emaar", "sobha", "nakheel", "omniyat", "binghatti", "meraas", "azizi", "tiger-properties"];
  for (const dev of topDevs) {
    if (clean.includes(`/developers/${dev}`)) return 500;
  }

  if (clean.includes("/buildings/")) return 400;
  if (clean.includes("/districts/")) return 350;
  if (clean.includes("/developers/")) return 300;

  if (clean.includes("/about")) return 200;
  if (clean.includes("/contact")) return 190;
  if (clean.includes("/editorial-policy")) return 180;
  if (clean.includes("/affiliate-disclosure")) return 170;
  if (clean.includes("/methodology")) return 160;

  return 100;
}

function extractUrlsFromSitemap() {
  const dirs = [
    path.resolve(process.cwd(), "out"),
    path.resolve(process.cwd(), "public"),
  ];

  let targetDir = null;
  for (const d of dirs) {
    if (fs.existsSync(d) && fs.existsSync(path.join(d, "sitemap.xml"))) {
      targetDir = d;
      break;
    }
  }

  if (!targetDir) return [];

  const urls = [];
  const files = fs.readdirSync(targetDir).filter((f) => f.startsWith("sitemap") && f.endsWith(".xml"));

  for (const f of files) {
    const content = fs.readFileSync(path.join(targetDir, f), "utf8");
    const locMatches = content.match(/<loc>(.*?)<\/loc>/g) || [];
    for (const m of locMatches) {
      const u = m.replace(/<\/?loc>/g, "").trim();
      if (u.startsWith("http") && !u.endsWith(".xml")) {
        urls.push(u);
      }
    }
  }

  const uniqueUrls = Array.from(new Set(urls));
  uniqueUrls.sort((a, b) => computeUrlPriorityScore(b) - computeUrlPriorityScore(a));
  return uniqueUrls;
}

function expandMultilangUrls(subpaths) {
  const urls = new Set();
  for (const rawPath of subpaths) {
    let clean = rawPath.trim();
    if (!clean.startsWith("/")) clean = "/" + clean;
    if (clean !== "/" && !clean.endsWith("/")) clean += "/";

    for (const lang of LANG_CODES) {
      if (lang === "en") {
        urls.add(`${BASE_URL}${clean}`);
      } else {
        urls.add(`${BASE_URL}/${lang}${clean}`);
      }
    }
  }
  return Array.from(urls);
}

function loadCatalogSlugs() {
  const readSlugs = (relPath) => {
    const full = path.resolve(process.cwd(), relPath);
    if (!fs.existsSync(full)) return new Set();
    const text = fs.readFileSync(full, "utf8");
    return new Set([...text.matchAll(/slug:\s*["']([^"']+)["']/g)].map((m) => m[1]));
  };

  const buildingSlugs = readSlugs("src/data/buildings.ts");
  const districtSlugs = readSlugs("src/data/districts.ts");
  const developerSlugs = readSlugs("src/data/developers.ts");
  const comparisonSlugs = readSlugs("src/data/comparisons.ts");

  // Map each building slug to its districtSlug for cascading updates
  const buildingDistrictMap = new Map();
  const buildingsPath = path.resolve(process.cwd(), "src/data/buildings.ts");
  if (fs.existsSync(buildingsPath)) {
    const lines = fs.readFileSync(buildingsPath, "utf8").split(/\r?\n/);
    let currentSlug = null;
    for (const line of lines) {
      const sm = line.match(/^\s*slug:\s*["']([^"']+)["']/);
      if (sm) currentSlug = sm[1];
      const dm = line.match(/^\s*districtSlug:\s*["']([^"']+)["']/);
      if (dm && currentSlug) {
        buildingDistrictMap.set(currentSlug, dm[1]);
        currentSlug = null;
      }
    }
  }

  return { buildingSlugs, districtSlugs, developerSlugs, comparisonSlugs, buildingDistrictMap };
}

function readGitFileAtRev(rev, filePath) {
  try {
    return execSync(`git show "${rev}:${filePath}"`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 20 * 1024 * 1024,
    });
  } catch {
    const abs = path.resolve(process.cwd(), filePath);
    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : "";
  }
}

function findTouchedSlugsInFile(filePath, baseRev, headRev, knownSlugs) {
  const touched = new Set();
  let diffText = "";
  try {
    diffText = execSync(`git diff -U0 "${baseRev}" "${headRev}" -- "${filePath}"`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 20 * 1024 * 1024,
    });
  } catch {
    return touched;
  }

  if (!diffText.trim()) return touched;

  // 1. Collect all new-side changed line numbers from @@ hunks + scan inline slugs in diff lines
  const changedNewLines = [];
  for (const line of diffText.split(/\r?\n/)) {
    const hunk = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
    if (hunk) {
      const start = Number(hunk[1]);
      const count = hunk[2] !== undefined ? Number(hunk[2]) : 1;
      for (let ln = start; ln < start + Math.max(1, count); ln++) {
        changedNewLines.push(ln);
      }
    } else if (line.startsWith("+") || line.startsWith("-")) {
      const slugProp = line.match(/slug:\s*["']([^"']+)["']/);
      if (slugProp && knownSlugs.has(slugProp[1])) touched.add(slugProp[1]);
      const keyProp = line.match(/^\s*[+-]\s*["']?([a-z0-9-]+)["']?\s*:\s*\{/);
      if (keyProp && knownSlugs.has(keyProp[1])) touched.add(keyProp[1]);
    }
  }

  // 2. Map each changed line number in headRev to its enclosing slug block
  if (changedNewLines.length > 0) {
    const fileContent = readGitFileAtRev(headRev, filePath);
    if (fileContent) {
      const lines = fileContent.split(/\r?\n/);
      const lineToSlug = new Array(lines.length + 1).fill(null);
      let activeSlug = null;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const slugProp = line.match(/^\s*slug:\s*["']([^"']+)["']/);
        if (slugProp && knownSlugs.has(slugProp[1])) {
          activeSlug = slugProp[1];
          // Backfill ~10 lines prior for object start (id, legacyId, etc.)
          for (let k = Math.max(1, i - 10); k <= i + 1; k++) {
            if (!lineToSlug[k]) lineToSlug[k] = activeSlug;
          }
        } else {
          const keyProp = line.match(/^\s*["']?([a-z0-9-]+)["']?\s*:\s*\{/);
          if (keyProp && knownSlugs.has(keyProp[1])) {
            activeSlug = keyProp[1];
          }
        }
        lineToSlug[i + 1] = activeSlug;
      }

      for (const ln of changedNewLines) {
        if (ln >= 1 && ln < lineToSlug.length && lineToSlug[ln]) {
          touched.add(lineToSlug[ln]);
        }
      }
    }
  }

  return touched;
}

function resolveDiffUrls(baseRev, headRev) {
  let changedFilesRaw = "";
  try {
    changedFilesRaw = execSync(`git diff --name-only "${baseRev}" "${headRev}"`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (err) {
    console.warn(`⚠️ Unable to compute git diff (${baseRev}..${headRev}): ${err.message}`);
    return null;
  }

  const changedFiles = changedFilesRaw
    .split(/\r?\n/)
    .map((f) => f.trim())
    .filter(Boolean);

  if (changedFiles.length === 0) return [];

  const { buildingSlugs, districtSlugs, developerSlugs, comparisonSlugs, buildingDistrictMap } = loadCatalogSlugs();
  const routePaths = new Set();

  const buildingDataFiles = [
    "src/data/buildings.ts",
    "src/data/localizedContent.ts",
    "src/data/localizedInvestorAudits.ts",
    "src/data/explosiveAudits.ts",
    "src/data/floorPlanI18n.ts",
    "src/data/investorRealityCheck.ts",
    "src/data/dldSync.ts",
    "src/data/localizedAiFacts.ts",
    "src/data/localizedAuditReview.ts",
    "src/data/localizedFacadeSpecs.ts",
    "src/data/localizedFoundationSpecs.ts",
    "src/data/localizedLateralSystems.ts",
    "src/data/localizedOperatingSpecs.ts",
    "src/data/localizedProceduralAudits.ts",
    "src/data/localizedVerticalTransportSpecs.ts",
    "src/data/localizedWindStructuralSpecs.ts",
  ];

  const staticFileRouteMap = [
    { match: (f) => f === "src/app/page.tsx" || f === "src/data/localizedMatrix.ts", route: "/" },
    { match: (f) => f === "src/app/buildings/page.tsx", route: "/buildings/" },
    { match: (f) => f === "src/app/districts/page.tsx", route: "/districts/" },
    { match: (f) => f === "src/app/developers/page.tsx" || f === "src/data/localizedDevelopersPage.ts", route: "/developers/" },
    { match: (f) => f === "src/app/quiz/page.tsx" || f === "src/components/PropertyQuizStandalone.tsx" || f === "src/data/localizedQuiz.ts", route: "/quiz/" },
    { match: (f) => f === "src/app/calculator/page.tsx" || f === "src/components/RoiCalculator.tsx", route: "/calculator/" },
    { match: (f) => f === "src/app/compare/page.tsx", route: "/compare/" },
    { match: (f) => f === "src/app/golden-visa/page.tsx", route: "/golden-visa/" },
    { match: (f) => f === "src/app/methodology/page.tsx" || f === "src/data/localizedMethodology.ts", route: "/methodology/" },
    { match: (f) => f === "src/app/about/page.tsx" || f === "src/components/AboutClient.tsx", route: "/about/" },
    { match: (f) => f === "src/app/contact/page.tsx" || f === "src/data/localizedContact.ts", route: "/contact/" },
    { match: (f) => f === "src/app/editorial-policy/page.tsx" || f === "src/components/EditorialPolicyClient.tsx", route: "/editorial-policy/" },
    { match: (f) => f === "src/app/affiliate-disclosure/page.tsx" || f === "src/components/AffiliateDisclosureClient.tsx", route: "/affiliate-disclosure/" },
  ];

  for (const file of changedFiles) {
    // 1. Building data & localized audits
    if (
      buildingDataFiles.includes(file) ||
      file.startsWith("src/data/localizedAuditReviews/")
    ) {
      const touchedBuildings = findTouchedSlugsInFile(file, baseRev, headRev, buildingSlugs);
      for (const bSlug of touchedBuildings) {
        routePaths.add(`/buildings/${bSlug}/`);
        const dSlug = buildingDistrictMap.get(bSlug);
        if (dSlug) routePaths.add(`/districts/${dSlug}/`);
      }
      if (file === "src/data/buildings.ts" && touchedBuildings.size > 0) {
        routePaths.add("/buildings/");
      }

      // localizedContent.ts also stores localized districts
      if (file === "src/data/localizedContent.ts") {
        const touchedDistricts = findTouchedSlugsInFile(file, baseRev, headRev, districtSlugs);
        for (const dSlug of touchedDistricts) routePaths.add(`/districts/${dSlug}/`);
      }
      continue;
    }

    // 2. District data
    if (file === "src/data/districts.ts" || file.startsWith("src/data/localizedDistricts/")) {
      const touchedDistricts = findTouchedSlugsInFile(file, baseRev, headRev, districtSlugs);
      for (const dSlug of touchedDistricts) routePaths.add(`/districts/${dSlug}/`);
      if (file === "src/data/districts.ts" && touchedDistricts.size > 0) {
        routePaths.add("/districts/");
      }
      continue;
    }

    // 3b. Comparison data
    if (file === "src/data/comparisons.ts") {
      const touchedComparisons = findTouchedSlugsInFile(file, baseRev, headRev, comparisonSlugs);
      for (const cSlug of touchedComparisons) routePaths.add(`/compare/${cSlug}/`);
      if (touchedComparisons.size > 0) routePaths.add("/compare/");
      continue;
    }

    // 3. Developer data
    if (file === "src/data/developers.ts") {
      const touchedDevs = findTouchedSlugsInFile(file, baseRev, headRev, developerSlugs);
      for (const devSlug of touchedDevs) routePaths.add(`/developers/${devSlug}/`);
      if (touchedDevs.size > 0) routePaths.add("/developers/");
      continue;
    }

    // 4. Static page routes
    for (const mapping of staticFileRouteMap) {
      if (mapping.match(file)) {
        routePaths.add(mapping.route);
      }
    }
  }

  const expanded = expandMultilangUrls(Array.from(routePaths));
  expanded.sort((a, b) => computeUrlPriorityScore(b) - computeUrlPriorityScore(a));
  return expanded;
}

async function inspectUrlStatus(inspectionUrl, accessToken, siteUrl) {
  const res = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ inspectionUrl, siteUrl }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return { ok: false, status: res.status, error: errText };
  }

  const data = await res.json();
  const idx = data.inspectionResult?.indexStatusResult || {};
  return {
    ok: true,
    verdict: idx.verdict || "NEUTRAL",
    coverageState: idx.coverageState || "",
    lastCrawlTime: idx.lastCrawlTime || null,
  };
}

async function selectUnindexedUrls(allUrls, accessToken, limit) {
  let siteUrl = process.env.GSC_SITE_URL || "sc-domain:dubai-architecture.info";
  const dayNumber = Math.floor(Date.now() / 86400000);
  const startOffset = (dayNumber * limit) % allUrls.length;
  const rotatedUrls = [];
  for (let i = 0; i < allUrls.length; i++) {
    rotatedUrls.push(allUrls[(startOffset + i) % allUrls.length]);
  }

  const candidates = [];
  let inspected = 0;
  let alreadyIndexed = 0;
  let recentlyCrawled = 0;
  let inspectionErrors = 0;
  const nowMs = Date.now();
  const cooldownMs = RECENT_CRAWL_COOLDOWN_DAYS * 86400000;

  console.log(
    `🔎 Checking GSC index status (starting at offset ${startOffset + 1}/${allUrls.length}, skipping indexed & recently crawled < ${RECENT_CRAWL_COOLDOWN_DAYS}d)...`
  );

  for (let i = 0; i < rotatedUrls.length && candidates.length < limit; i += INSPECT_CONCURRENCY) {
    const chunk = rotatedUrls.slice(i, i + INSPECT_CONCURRENCY);
    const results = await Promise.all(
      chunk.map(async (url) => {
        let res = await inspectUrlStatus(url, accessToken, siteUrl);
        if (!res.ok && res.status === 403 && siteUrl.startsWith("sc-domain:")) {
          siteUrl = `${BASE_URL}/`;
          res = await inspectUrlStatus(url, accessToken, siteUrl);
        }
        return { url, res };
      })
    );

    for (const { url, res } of results) {
      inspected++;
      if (!res.ok) {
        inspectionErrors++;
        if (res.status === 429) {
          console.warn("⚠️ GSC URL Inspection quota limit hit; stopping inspection scan.");
          return { candidates, inspected, alreadyIndexed, recentlyCrawled, inspectionErrors };
        }
        continue;
      }

      if (res.verdict === "PASS") {
        alreadyIndexed++;
        continue;
      }

      if (res.lastCrawlTime) {
        const crawlAgeMs = nowMs - new Date(res.lastCrawlTime).getTime();
        if (crawlAgeMs < cooldownMs) {
          recentlyCrawled++;
          continue;
        }
      }

      if (candidates.length < limit) {
        candidates.push(url);
      }
    }

    if (inspected % 50 === 0 || candidates.length >= limit) {
      console.log(
        `   Progress: inspected ${inspected}/${rotatedUrls.length} | indexed: ${alreadyIndexed} | cooldown: ${recentlyCrawled} | queued: ${candidates.length}`
      );
    }

    if (candidates.length < limit) {
      await new Promise((r) => setTimeout(r, 150));
    }
  }

  return { candidates, inspected, alreadyIndexed, recentlyCrawled, inspectionErrors };
}

async function publishUrl(url, accessToken) {
  const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      url,
      type: "URL_UPDATED",
    }),
  });

  return { ok: res.ok, status: res.status, text: await res.text() };
}

async function main() {
  console.log("🔍 Checking Google Indexing API configuration...");

  const mode = getArgValue("--mode", "unindexed");
  const isDryRun = process.argv.includes("--dry-run");
  const batchArg = getArgValue("--batch", null);
  const baseRev = getArgValue("--base", "HEAD~1");
  const headRev = getArgValue("--head", "HEAD");

  const allUrls = extractUrlsFromSitemap();
  if (allUrls.length === 0) {
    console.warn("⚠️ No URLs found in sitemap.xml. Ensure 'npm run build' has generated out/sitemap.xml.");
    return;
  }

  let urlsToPush = [];

  if (batchArg !== null) {
    const totalBatches = Math.max(1, Math.ceil(allUrls.length / DAILY_QUOTA_LIMIT));
    const batchIndex = Number(batchArg) % totalBatches;
    const startIdx = batchIndex * DAILY_QUOTA_LIMIT;
    urlsToPush = allUrls.slice(startIdx, startIdx + DAILY_QUOTA_LIMIT);
    console.log(
      `📦 Manual Batch ${batchIndex + 1}/${totalBatches} selected (URLs ${startIdx + 1}-${startIdx + urlsToPush.length} of ${allUrls.length}).`
    );
  } else if (mode === "diff") {
    const diffUrls = resolveDiffUrls(baseRev, headRev);
    if (diffUrls === null) {
      console.log("ℹ️ Could not compute git diff; skipping Indexing API safely.");
      return;
    }
    if (diffUrls.length === 0) {
      console.log("✅ No content pages changed in this commit. Skipping Google Indexing API (0 requests).");
      return;
    }
    urlsToPush = diffUrls.slice(0, DAILY_QUOTA_LIMIT);
    console.log(
      `📝 Diff mode (${baseRev}..${headRev}): detected ${diffUrls.length} changed/new URL(s) to notify.`
    );
  }

  if (isDryRun && (batchArg !== null || mode === "diff")) {
    console.log(`🧪 Dry run (${mode}): ${urlsToPush.length} URL(s) would be pushed.`);
    console.log("Sample URLs:", urlsToPush.slice(0, 15));
    return;
  }

  const credentials = loadCredentials();
  if (!credentials || !credentials.client_email || !credentials.private_key) {
    console.log("ℹ️  [Google Indexing API] Key not provided or not found.");
    console.log("   (Skipping notification step gracefully, build will continue).");
    return;
  }

  console.log(`🔑 Authenticating as: ${credentials.client_email}...`);
  let accessToken;
  try {
    accessToken = await getAccessToken(credentials.client_email, credentials.private_key);
    console.log("✅ OAuth2 Access Token successfully generated.");
  } catch (err) {
    console.error("❌ Authentication failed:", err.message);
    return;
  }

  if (batchArg === null && mode === "unindexed") {
    const scan = await selectUnindexedUrls(allUrls, accessToken, DAILY_QUOTA_LIMIT);
    if (scan.inspected > 0 && scan.inspectionErrors === scan.inspected) {
      console.warn("⚠️ GSC Inspection failed on all URLs; skipping Indexing API to avoid blind spam.");
      return;
    }
    urlsToPush = scan.candidates;
    if (urlsToPush.length === 0) {
      console.log(
        `🎉 All ${allUrls.length} URLs are either indexed (${scan.alreadyIndexed}) or recently crawled (<${RECENT_CRAWL_COOLDOWN_DAYS}d: ${scan.recentlyCrawled}). 0 Indexing API requests needed!`
      );
      return;
    }
  }

  if (isDryRun) {
    console.log(`🧪 Dry run (${mode}): ${urlsToPush.length} unindexed URL(s) would be pushed.`);
    console.log("First 15 URLs:", urlsToPush.slice(0, 15));
    return;
  }

  console.log(`🚀 Dispatching ${urlsToPush.length} URL(s) to Google Indexing API...`);
  let successCount = 0;
  let failCount = 0;
  let consecutiveRateLimits = 0;
  let quotaExhausted = false;

  for (let i = 0; i < urlsToPush.length && !quotaExhausted; i++) {
    const url = urlsToPush[i];
    let retries = 0;
    let published = false;

    while (!published && retries < 2) {
      try {
        const result = await publishUrl(url, accessToken);
        if (result.ok) {
          successCount++;
          consecutiveRateLimits = 0;
          published = true;
          console.log(`   [${i + 1}/${urlsToPush.length}] ✅ 200 OK: ${url}`);
        } else if (result.status === 429) {
          const isDailyQuota = /per day|daily|day/i.test(result.text || "");
          if (isDailyQuota || consecutiveRateLimits >= 1) {
            console.warn(
              `   🛑 Daily Google Indexing API quota exhausted on ${url}. Stopping gracefully (${successCount} published this run).`
            );
            quotaExhausted = true;
            failCount++;
            break;
          }

          consecutiveRateLimits++;
          retries++;
          console.warn(
            `   ⏳ Rate limit 429 hit on ${url}. Waiting 65s once to verify per-minute vs daily quota...`
          );
          await new Promise((r) => setTimeout(r, 65000));
        } else {
          failCount++;
          published = true;
          console.warn(
            `   [${i + 1}/${urlsToPush.length}] ⚠️ Status ${result.status}: ${url} (${result.text.slice(0, 160)})`
          );
        }
      } catch (err) {
        failCount++;
        published = true;
        console.warn(`   [${i + 1}/${urlsToPush.length}] ❌ Error: ${err.message}`);
      }
    }

    if (!published && !quotaExhausted) {
      failCount++;
    }

    if (!quotaExhausted) {
      await new Promise((r) => setTimeout(r, 1200));
    }
  }

  console.log(`\n🎉 Google Indexing API run completed: ${successCount} published, ${failCount} failed.`);
}

main().catch((err) => {
  console.error("Unexpected error in Indexing script:", err);
});
