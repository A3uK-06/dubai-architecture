// Configuration for the free RSS + Gemini + Discord social monitor.
// Edit feeds, keywords, and account warmup levels here.

export const WARMUP_LEVELS = {
  reddit: "new", // "new" (0 links) | "warming" (rarely, ~1 in 5) | "trusted" (natural source link)
  quora: "new",
  linkedin: "trusted", // Personal LinkedIn posts allow links (best in first comment)
  x: "warming",
  expat: "new",
  wertpapier: "new",
};

// Local keyword filter (case-insensitive substring match).
// Only posts matching at least one keyword are sent to Gemini.
export const KEYWORDS = [
  // Comparisons & districts
  "dubai marina",
  "business bay",
  "downtown dubai",
  "creek harbour",
  "palm jumeirah",
  "dubai hills",
  "jlt",
  "jbr",
  "jvc",
  "difc",
  "city walk",
  "dubai harbour",
  // Buildings & developers
  "burj khalifa",
  "address sky view",
  "address downtown",
  "cayan tower",
  "princess tower",
  "one za'abeel",
  "emaar",
  "damac",
  "sobha",
  "omniyat",
  "meraas",
  // Investment & buying intent
  "golden visa",
  "dld fee",
  "service charge",
  "service charges",
  "off-plan",
  "off plan",
  "roi dubai",
  "rental yield",
  "hidden cost",
  "hidden costs",
  "buying property in dubai",
  "buy property in dubai",
  "invest in dubai",
  "real estate dubai",
  // German / French triggers
  "dubai immobilien",
  "dubai wohnung",
  "immobilier dubai",
  "investir à dubai",
  "investir a dubai",
  // Arabic triggers
  "عقارات دبي",
  "شقق دبي",
  "الاستثمار في دبي",
  "الإقامة الذهبية",
];

// Relevant pages on dubai-architecture.info that Gemini may reference
// ONLY when warmup level allows links and the link directly helps answer the question.
export const SITE_LINKS = [
  {
    url: "https://dubai-architecture.info/compare/dubai-marina-vs-business-bay/",
    topic: "Dubai Marina vs Business Bay comparison (ROI, service charges, audience)",
  },
  {
    url: "https://dubai-architecture.info/compare/downtown-dubai-vs-creek-harbour/",
    topic: "Downtown Dubai vs Dubai Creek Harbour comparison",
  },
  {
    url: "https://dubai-architecture.info/compare/palm-jumeirah-vs-dubai-hills/",
    topic: "Palm Jumeirah vs Dubai Hills Estate comparison",
  },
  {
    url: "https://dubai-architecture.info/compare/difc-vs-downtown-dubai/",
    topic: "DIFC vs Downtown Dubai comparison",
  },
  {
    url: "https://dubai-architecture.info/compare/dubai-marina-vs-jbr/",
    topic: "Dubai Marina vs JBR comparison",
  },
  {
    url: "https://dubai-architecture.info/calculator/",
    topic: "ROI, rental yield & full purchase cost calculator (DLD 4%, service charges)",
  },
  {
    url: "https://dubai-architecture.info/golden-visa/",
    topic: "UAE Golden Visa 2M AED eligibility checker & guide",
  },
  {
    url: "https://dubai-architecture.info/buildings/",
    topic: "Full Dubai skyscrapers & buildings archive",
  },
];

// Enabled RSS/Atom feeds.
// Reddit RSS works out of the box with no API key.
// For Quora, LinkedIn, X, Expat.com, and Wertpapier-Forum:
// create free alerts at https://www.google.com/alerts with "Deliver to: RSS feed"
// and paste the generated feed URL below.
export const FEEDS = [
  // --- Reddit (direct native RSS) ---
  {
    name: "Reddit r/dubairealestate (new)",
    platform: "reddit",
    url: "https://www.reddit.com/r/dubairealestate/new/.rss",
    enabled: true,
    skipKeywordFilter: true, // Almost every post in this subreddit is relevant
  },
  {
    name: "Reddit r/dubai (real estate search)",
    platform: "reddit",
    url: "https://www.reddit.com/r/dubai/search.rss?q=property+OR+apartment+OR+marina+OR+business+bay+OR+golden+visa+OR+dld&restrict_sr=1&sort=new",
    enabled: true,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/personalfinanceindia (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/personalfinanceindia/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: true,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/Finanzen (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/Finanzen/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: true,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/vosfinances (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/vosfinances/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: true,
    skipKeywordFilter: false,
  },

  // --- Google Alerts RSS (paste your generated URLs & set enabled: true) ---
  {
    name: "Quora (Dubai real estate)",
    platform: "quora",
    url: "PASTE_GOOGLE_ALERTS_RSS_URL_FOR_QUORA",
    enabled: false,
    skipKeywordFilter: true,
  },
  {
    name: "LinkedIn (Dubai real estate)",
    platform: "linkedin",
    url: "PASTE_GOOGLE_ALERTS_RSS_URL_FOR_LINKEDIN",
    enabled: false,
    skipKeywordFilter: true,
  },
  {
    name: "X / Twitter (Dubai EN/AR)",
    platform: "x",
    url: "PASTE_GOOGLE_ALERTS_RSS_URL_FOR_X",
    enabled: false,
    skipKeywordFilter: true,
  },
  {
    name: "Expat.com (Dubai EN/FR)",
    platform: "expat",
    url: "PASTE_GOOGLE_ALERTS_RSS_URL_FOR_EXPAT",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Wertpapier-Forum (DE)",
    platform: "wertpapier",
    url: "PASTE_GOOGLE_ALERTS_RSS_URL_FOR_WERTPAPIER",
    enabled: false,
    skipKeywordFilter: false,
  },
];
