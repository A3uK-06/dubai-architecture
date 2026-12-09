import fs from "fs";
import path from "path";

let failures = 0;

function fail(msg) {
  console.error("❌ i18n check failed:", msg);
  failures++;
}

// 1. Verify all buildings exist in all 9 non-English LOCALIZED_BUILDINGS_*
const bSrc = fs.readFileSync("src/data/buildings.ts", "utf8");
const buildingSlugs = [...bSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const lcSrc = fs.readFileSync("src/data/localizedContent.ts", "utf8");

for (const lang of ["RU", "AR", "ZH", "DE", "FR", "IT", "TR", "HI", "UR"]) {
  const idx = lcSrc.indexOf(`LOCALIZED_BUILDINGS_${lang}`);
  const nextIdx = lcSrc.indexOf("export const LOCALIZED_BUILDINGS_", idx + 10);
  const slice = nextIdx > -1 ? lcSrc.slice(idx, nextIdx) : lcSrc.slice(idx);
  const missing = buildingSlugs.filter((s) => !slice.includes(`"${s}"`));
  if (missing.length > 0) {
    fail(`localizedContent.ts LOCALIZED_BUILDINGS_${lang} is missing ${missing.length} buildings: ${missing.join(", ")}`);
  }
  const missingStruct = buildingSlugs.filter((s) => {
    const m = slice.match(new RegExp(`"${s}":\\s*\\{[\\s\\S]*?\\n  \\}`));
    return m && !m[0].includes('"structuralSystem"');
  });
  if (missingStruct.length > 0) {
    fail(`localizedContent.ts LOCALIZED_BUILDINGS_${lang} is missing structuralSystem for ${missingStruct.length} buildings: ${missingStruct.join(", ")}`);
  }
}

// 2. Verify all districts exist in all 9 non-English localizedDistricts/*.ts
const dSrc = fs.readFileSync("src/data/districts.ts", "utf8");
const districtSlugs = [...dSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

for (const lang of ["ru", "ar", "zh", "de", "fr", "it", "tr", "hi", "ur"]) {
  const df = fs.readFileSync(`src/data/localizedDistricts/${lang}.ts`, "utf8");
  const missing = districtSlugs.filter((s) => !df.includes(`"${s}"`));
  if (missing.length > 0) {
    fail(`localizedDistricts/${lang}.ts is missing ${missing.length} districts: ${missing.join(", ")}`);
  }
}

// 3. Verify technical spec strings in buildings.ts are in localized*Specs.ts
const specFields = [
  "bedrockType",
  "raftThicknessMeters",
  "dampingSystem",
  "concreteGrade",
  "glazingSpec",
  "bmuSystem",
  "zoningStrategy",
  "coolingProvider",
  "chillerBilling",
  "acousticRating",
  "columnImpact",
  "balconyDepth",
  "urbanIntegration",
];

const specDicts = [
  "src/data/localizedFoundationSpecs.ts",
  "src/data/localizedWindStructuralSpecs.ts",
  "src/data/localizedFacadeSpecs.ts",
  "src/data/localizedVerticalTransportSpecs.ts",
  "src/data/localizedOperatingSpecs.ts",
  "src/data/localizedLateralSystems.ts",
  "src/data/technicalTranslations.ts",
].map((f) => fs.readFileSync(f, "utf8")).join("\n");

for (const field of specFields) {
  const re = new RegExp(`${field}:\\s*"([^"]+)"`, "g");
  const vals = new Set([...bSrc.matchAll(re)].map((m) => m[1]));
  const missing = [...vals].filter((v) => !specDicts.includes(`"${v}"`));
  if (missing.length > 0) {
    fail(`${field} has ${missing.length} untranslated value(s): ${missing.join(" | ")}`);
  }
}

// 4. Verify no hardcoded <Link href="/..."> in src/components/*.tsx
for (const file of fs.readdirSync("src/components")) {
  if (!file.endsWith(".tsx")) continue;
  const lines = fs.readFileSync(path.join("src/components", file), "utf8").split("\n");
  lines.forEach((l, i) => {
    if (/<Link[^>]*href=["'`]\//.test(l) || /href=\{["'`]\//.test(l)) {
      fail(`src/components/${file}:${i + 1} has hardcoded root href without localeHref(): ${l.trim()}`);
    }
  });
}

// 5. Verify no hardcoded Cyrillic JSX/UI leaks in components (outside ru: blocks and dedicated RU views)
const RU_ALLOWED_FILES = new Set(["AboutClient.tsx", "AffiliateDisclosureClient.tsx", "EditorialPolicyClient.tsx", "GoogleAnalytics.tsx"]);
for (const file of fs.readdirSync("src/components")) {
  if (!file.endsWith(".tsx") || RU_ALLOWED_FILES.has(file)) continue;
  const lines = fs.readFileSync(path.join("src/components", file), "utf8").split("\n");
  let inRuBlock = false;
  let ruDepth = 0;
  lines.forEach((l, i) => {
    if (!inRuBlock && /^\s*ru\s*:\s*\{/.test(l)) {
      inRuBlock = true;
      ruDepth = (l.match(/\{/g) || []).length - (l.match(/\}/g) || []).length;
      if (ruDepth <= 0) inRuBlock = false;
      return;
    }
    if (inRuBlock) {
      ruDepth += (l.match(/\{/g) || []).length - (l.match(/\}/g) || []).length;
      if (ruDepth <= 0) inRuBlock = false;
      return;
    }
    const prev = i > 0 ? lines[i - 1] : "";
    if (
      /[\u0400-\u04FF]/.test(l) &&
      !/^\s*\/\//.test(l) &&
      !/^\s*\{\/\*/.test(l) &&
      !/^\s*(en|ru|ar|zh|de|fr|it|tr|hi|ur)\s*:/.test(l) &&
      !/code:\s*["']ru["']/.test(l) &&
      !/\.includes\(["']/.test(l) &&
      !/startsWith\(["']Другая страна/.test(l) &&
      !/lang\s*===\s*["']ru["']/.test(l) &&
      !/siteLang\s*===\s*["']ru["']/.test(l) &&
      !/siteLang\s*===\s*["']ru["']/.test(prev)
    ) {
      fail(`src/components/${file}:${i + 1} has hardcoded Cyrillic text: ${l.trim()}`);
    }
  });
}

// 6. Verify no untranslated common English UI labels leak into non-English dictionaries
const forbiddenInNonEn = [
  { file: "src/data/investorRealityCheck.ts", pattern: /"[^"\n]*View Blocker Radar[^"\n]*"/g, maxAllowed: 1 },
  { file: "src/data/dldSync.ts", pattern: /DLD Open Data/g, maxAllowed: 2 },
  { file: "src/data/localizedMatrix.ts", pattern: /Chiller-Free/g, maxAllowed: 1 },
  { file: "src/i18n/translations.ts", pattern: /"chillerLabel":\s*"Chiller"/g, maxAllowed: 1 },
  { file: "src/i18n/translations.ts", pattern: /"MICRO-LOCATION COMPARATIVE AUDIT"/g, maxAllowed: 1 },
  { file: "src/i18n/translations.ts", pattern: /"TRANSIT MOBILITY & BOTTLENECK AUDIT"/g, maxAllowed: 1 },
  { file: "src/i18n/translations.ts", pattern: /"OPERATING REALITY & INFRASTRUCTURE"/g, maxAllowed: 1 },
];
for (const { file, pattern, maxAllowed } of forbiddenInNonEn) {
  const content = fs.readFileSync(file, "utf8");
  const count = (content.match(pattern) || []).length;
  if (count > maxAllowed) {
    fail(`${file} has ${count} occurrences of ${pattern} (expected at most ${maxAllowed} for English only)`);
  }
}

// 7. Verify all 10 languages exist in QUIZ_I18N
const quizSrc = fs.readFileSync("src/data/localizedQuiz.ts", "utf8");
for (const lang of ["en", "ru", "ar", "zh", "de", "fr", "it", "tr", "hi", "ur"]) {
  if (!new RegExp(`\\n  ${lang}:\\s*\\{`).test(quizSrc)) {
    fail(`src/data/localizedQuiz.ts is missing language block: ${lang}`);
  }
}

if (failures > 0) {
  console.error(`\n💥 i18n verification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(`✅ i18n verification passed: ${buildingSlugs.length} buildings x 10 langs, ${districtSlugs.length} districts x 10 langs, 0 missing specs, 0 hardcoded component links.`);
