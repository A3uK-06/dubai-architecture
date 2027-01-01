#!/usr/bin/env node

/**
 * Free RSS -> Keyword Filter -> Gemini AI Draft -> Discord Webhook monitor.
 * Zero external npm dependencies (requires Node.js 18+).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FEEDS, KEYWORDS, SITE_LINKS, WARMUP_LEVELS } from "./config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATE_PATH = path.join(__dirname, "state.json");
const ENV_PATH = path.join(__dirname, ".env");

function loadEnv() {
  if (!fs.existsSync(ENV_PATH)) return;
  const lines = fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (!match) continue;
    const key = match[1];
    let val = (match[2] || "").trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MAX_ITEMS_PER_RUN = Number(process.env.MAX_ITEMS_PER_RUN || "5");
const DRY_RUN = process.argv.includes("--dry-run");

function loadState() {
  if (!fs.existsSync(STATE_PATH)) {
    return { seen: [], initialized: false };
  }
  try {
    return JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
  } catch {
    return { seen: [], initialized: false };
  }
}

function saveState(state) {
  // Keep only the last 1000 seen IDs so state.json stays tiny
  state.seen = state.seen.slice(-1000);
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2), "utf8");
}

function decodeXml(str = "") {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? decodeXml(m[1]) : "";
}

function extractAtomLink(block) {
  const m = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*>/i);
  if (m) return decodeXml(m[1]);
  return extractTag(block, "link");
}

function parseFeed(xml) {
  const items = [];
  // Atom (<entry>) — used by Reddit & Google Alerts
  const entries = xml.match(/<entry[\s\S]*?<\/entry>/gi) || [];
  for (const entry of entries) {
    const title = extractTag(entry, "title");
    const link = extractAtomLink(entry);
    const id = extractTag(entry, "id") || link || title;
    const summary =
      extractTag(entry, "content") || extractTag(entry, "summary") || "";
    if (link) items.push({ id, title, link, summary: summary.slice(0, 1200) });
  }
  if (items.length > 0) return items;

  // Classic RSS (<item>)
  const rssItems = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const item of rssItems) {
    const title = extractTag(item, "title");
    const link = extractTag(item, "link");
    const id = extractTag(item, "guid") || link || title;
    const summary =
      extractTag(item, "description") || extractTag(item, "content:encoded") || "";
    if (link) items.push({ id, title, link, summary: summary.slice(0, 1200) });
  }
  return items;
}

function matchesKeywords(item, skipFilter) {
  if (skipFilter) return true;
  const haystack = `${item.title} ${item.summary}`.toLowerCase();
  return KEYWORDS.some((kw) => haystack.includes(kw.toLowerCase()));
}

async function generateDraft({ feed, item }) {
  const warmup = WARMUP_LEVELS[feed.platform] || "new";
  const linkRule =
    warmup === "new"
      ? "Account warmup level is NEW: DO NOT include any URL or mention the website name at all."
      : warmup === "warming"
        ? "Account warmup level is WARMING: Do NOT include a URL unless the post explicitly asks for a comparison table, calculator, or Golden Visa breakdown (at most ~1 in 5 replies)."
        : "Account warmup level is TRUSTED: You may naturally include ONE relevant URL from the list below as a data source, never as a sales pitch.";

  const utmSource = encodeURIComponent((feed.platform || "social").toLowerCase());
  const utmContent = encodeURIComponent(
    String(item.title || item.id || "post")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "post"
  );
  const withUtm = (rawUrl) => {
    const sep = rawUrl.includes("?") ? "&" : "?";
    return `${rawUrl}${sep}utm_source=${utmSource}&utm_medium=referral&utm_campaign=seeding&utm_content=${utmContent}`;
  };

  const linksBlock =
    warmup === "new"
      ? "(Links disabled for NEW accounts.)"
      : SITE_LINKS.map((l) => `- ${withUtm(l.url)} — ${l.topic}`).join("\n");

  const todayStr = new Date().toISOString().slice(0, 10);
  const prompt = `Write a short, casual, genuinely human comment replying to this Dubai real estate / architecture post.

Today's date: ${todayStr}
Platform: ${feed.platform} (${feed.name})
${linkRule}

Available reference pages (use ONLY if allowed and directly relevant):
${linksBlock}

Post title: ${item.title}
Post excerpt: ${item.summary}
Post URL: ${item.link}

HARD RULES (if you break these, the comment looks like a bot):
1. Reply in the EXACT SAME LANGUAGE as the post (EN, DE, FR, AR).
2. DATE AWARENESS: Always compare any dates/events in the post against today's date (${todayStr}). Never write "book early", "save for later", "good list to bookmark", or "before prices go up" if the event is today, tomorrow, or already passed. React as if it's happening now/soon/recently.
3. PICK THE STRONGEST HOOK: Do NOT latch onto a random minor item from the middle of a list. Focus on the most notable, surprising, practical, or debatable detail (prices, crowds, road closures, an outlier venue, a contradiction).
4. MATCH THE MOOD (NO FORCED NEGATIVITY): Match the emotional tone of the post.
   - If the post is positive, aesthetic, scenic, or appreciative (e.g., praising a view, district, or photo), do NOT be cynical, snarky, or drop unprompted complaints about traffic, crowds, parking, or fees. Also avoid backhanded compliments like "nice now instead of a sauna". React genuinely to the vibe, view, light, or architecture instead.
   - Only bring up drawbacks (traffic, road closures, service charges, crowds) when the post actually asks for advice, compares areas, shares a practical guide, or complains about them itself.
   - Never default to clichés like "traffic in marina/downtown is brutal".
5. LENGTH: 1 to 2 (max 3) short sentences. Usually 12–35 words total. Never write paragraphs or essays.
6. VOICE & ANTI-TEMPLATE: Write like a real person typing quickly — plain, direct, slightly informal and unpolished.
   - NO AI clichés, openers, or hollow praise: "Great question", "Great list", "Good list to bookmark", "Thanks for sharing", "Always sneaks up on you", "Honestly,", "That's a classic", "When it comes to", "Here's the thing", "In summary", "Ultimately", "It really depends", "is no joke", "always buzzing", "super busy these days", "hope you find the right", "so true about", "huge congrats".
   - NEVER use the cookie-cutter pattern "[district] is [busy/buzzing/wild] right now, [generic wish/agree]". Comment on the specific fact, number, photo, or claim in the post — not the district in general.
   - NO structured lists, NO bold text, NO em-dashes (—). Use commas or periods instead.
   - Do NOT repeat/summarize the post back to the author. Jump straight into one concrete reaction, tip, or observation.
   - Example of the EXACT vibe we want (for a fun/casual post): "Not on a yacht like you, sadly 😂" — ultra-short, reactive, playful, zero fluff.
   - Abbreviations (NYE, ppl, tbh, ngl, rn, imo, probs, esp, wknd): use sparingly (0 or at most 1 per reply), NEVER spam "rn".
   - You may occasionally write place/district/venue names in lowercase (e.g., "downtown", "marina", "business bay", "burj khalifa") for a casual typing vibe. NEVER lowercase people's names (always capitalize names of individuals).
   - NO forced engagement-bait or rhetorical filler questions ("curious what you think", "what do you guys think?"). A short, genuinely practical question is totally fine occasionally, but keep it simple and direct.
   - Occasionally (not every time) include 1 tiny harmless typing quirk to feel human: e.g. starting a sentence lowercase, omitting the final period, or a missing space after a comma/period. Never alter factual numbers or URLs.
7. HUMOR: Default is NO joke. Add a tiny dry remark ONLY if it comes completely naturally in half a sentence (no punchlines, no forced "witty" setups, no cringe). Zero insults or snark aimed at users.
   - STRICT TABOO: NEVER joke about or touch religious topics under any circumstances.
8. NO salesy tone, NO fake enthusiasm, NO emojis unless it genuinely fits.

Return valid JSON only (no markdown fences):
{
  "relevant": true or false,
  "post_translation_ru": "accurate, concise Russian translation of the original post title and excerpt",
  "reply": "short, casual reply in the post's language",
  "translation_ru": "accurate Russian translation of the reply",
  "humor_note_ru": "only if a joke/allusion was actually used, 1 short sentence in Russian; otherwise empty string"
}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.75,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 300)}`);
  }

  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  return JSON.parse(raw);
}

function truncate(str, max) {
  if (!str) return "";
  return str.length <= max ? str : str.slice(0, max - 3) + "...";
}

async function sendToDiscord({ feed, item, draft }) {
  const warmup = WARMUP_LEVELS[feed.platform] || "new";
  const fields = [];
  if (draft.post_translation_ru) {
    fields.push({
      name: "Пост (перевод RU)",
      value: truncate(draft.post_translation_ru, 1020),
    });
  }
  fields.push(
    {
      name: "Ответ (готов к копированию)",
      value: truncate(draft.reply, 1020) || "—",
    },
    {
      name: "Перевод ответа (RU)",
      value: truncate(draft.translation_ru, 1020) || "—",
    }
  );
  if (draft.humor_note_ru) {
    fields.push({
      name: "Почему это зайдёт (юмор / контекст)",
      value: truncate(draft.humor_note_ru, 1020),
    });
  }

  const payload = {
    username: "Dubai Arch Monitor",
    embeds: [
      {
        title: truncate(item.title || "Новый пост", 250),
        url: item.link,
        color: 0x0f766e,
        description: `**Площадка:** ${feed.name} | **Прогрев:** \`${warmup}\``,
        fields,
        footer: { text: "Проверь и отправь вручную со своего аккаунта" },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  if (DRY_RUN) {
    console.log("[DRY RUN] Discord payload:", JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Discord Webhook ${res.status}: ${errText.slice(0, 200)}`);
  }
}

async function main() {
  if (!DRY_RUN && (!DISCORD_WEBHOOK_URL || !GEMINI_API_KEY)) {
    console.error(
      "Missing DISCORD_WEBHOOK_URL or GEMINI_API_KEY. Copy .env.example to .env and fill both values."
    );
    process.exit(1);
  }

  const state = loadState();
  const seenSet = new Set(state.seen);
  const activeFeeds = FEEDS.filter(
    (f) => f.enabled && f.url && !f.url.startsWith("PASTE_")
  );

  let sentCount = 0;
  let fetchedCount = 0;

  for (const feed of activeFeeds) {
    try {
      const res = await fetch(feed.url, {
        headers: {
          "User-Agent": "DubaiArchitectureMonitor/1.0 (+https://dubai-architecture.info)",
        },
      });
      if (!res.ok) {
        console.warn(`[WARN] ${feed.name}: HTTP ${res.status}`);
        continue;
      }
      const xml = await res.text();
      const items = parseFeed(xml);
      fetchedCount += items.length;

      // On the very first run, just mark existing items as seen so you don't get flooded
      if (!state.initialized) {
        for (const it of items) seenSet.add(it.id);
        continue;
      }

      for (const item of items) {
        if (seenSet.has(item.id)) continue;
        seenSet.add(item.id);

        if (!matchesKeywords(item, feed.skipKeywordFilter)) continue;
        if (sentCount >= MAX_ITEMS_PER_RUN) continue;

        console.log(`[NEW] ${feed.name}: ${item.title}`);
        const draft = await generateDraft({ feed, item });
        if (draft.relevant === false) {
          console.log("  -> Skipped (Gemini marked not relevant)");
          continue;
        }

        await sendToDiscord({ feed, item, draft });
        sentCount++;
        // Small pause to be polite to Discord/Gemini free tiers
        await new Promise((r) => setTimeout(r, 1500));
      }
      // Pause between feeds to avoid Reddit HTTP 429 rate-limiting
      await new Promise((r) => setTimeout(r, 1500));
    } catch (err) {
      console.error(`[ERROR] ${feed.name}:`, err.message);
    }
  }

  state.seen = Array.from(seenSet);
  if (!state.initialized) {
    state.initialized = true;
    console.log(
      `[INIT] Seeded ${state.seen.length} existing items from ${activeFeeds.length} feeds. Future runs will notify on NEW posts only.`
    );
  } else {
    console.log(
      `[DONE] Checked ${activeFeeds.length} feeds (${fetchedCount} items). Sent ${sentCount} notification(s).`
    );
  }
  saveState(state);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
