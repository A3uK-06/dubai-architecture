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
  // --- Reddit (via Google Alerts RSS — avoids HTTP 429 on VPS datacenter IP) ---
  {
    name: "Reddit (Google Alerts EN)",
    platform: "reddit",
    // Query: site:reddit.com ("dubai marina" OR "business bay" OR "golden visa" OR "dubai property" OR "dld fee")
    url: "https://www.google.com/alerts/feeds/04903177130703458879/17582656500815050972",
    enabled: true,
    skipKeywordFilter: true,
  },

  // --- Reddit direct native RSS (disabled: Reddit returns HTTP 429 on VPS IP) ---
  {
    name: "Reddit r/dubairealestate (new)",
    platform: "reddit",
    url: "https://www.reddit.com/r/dubairealestate/new/.rss",
    enabled: false,
    skipKeywordFilter: true, // Almost every post in this subreddit is relevant
  },
  {
    name: "Reddit r/DubaiProperty (new)",
    platform: "reddit",
    url: "https://www.reddit.com/r/DubaiProperty/new/.rss",
    enabled: false,
    skipKeywordFilter: true,
  },
  {
    name: "Reddit r/dubai (real estate search)",
    platform: "reddit",
    url: "https://www.reddit.com/r/dubai/search.rss?q=property+OR+apartment+OR+marina+OR+business+bay+OR+golden+visa+OR+dld+OR+emaar+OR+damac&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/UAE (real estate search)",
    platform: "reddit",
    url: "https://www.reddit.com/r/UAE/search.rss?q=dubai+property+OR+apartment+OR+golden+visa+OR+real+estate+OR+rent+vs+buy&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/expats (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/expats/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/realestateinvesting (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/realestateinvesting/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/personalfinanceindia (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/personalfinanceindia/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/IndianStreetBets (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/IndianStreetBets/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/NRI (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/NRI/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/FIREPakistan (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/FIREPakistan/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/UKPersonalFinance (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/UKPersonalFinance/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/Finanzen (dubai DE)",
    platform: "reddit",
    url: "https://www.reddit.com/r/Finanzen/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/vosfinances (dubai FR)",
    platform: "reddit",
    url: "https://www.reddit.com/r/vosfinances/search.rss?q=dubai&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },
  {
    name: "Reddit r/Egypt (dubai)",
    platform: "reddit",
    url: "https://www.reddit.com/r/Egypt/search.rss?q=dubai+property+OR+real+estate+OR+apartment&restrict_sr=1&sort=new",
    enabled: false,
    skipKeywordFilter: false,
  },

  // --- Google Alerts RSS (Quora, LinkedIn, X, Expat.com, Wertpapier-Forum) ---
  // Create each alert at https://www.google.com/alerts -> Deliver to: RSS feed
  // and paste the generated feed URL below, then set enabled: true.
  {
    name: "Quora (Dubai real estate EN)",
    platform: "quora",
    // Query: site:quora.com ("dubai marina" OR "business bay" OR "golden visa" OR "buy property in dubai" OR "dld fee")
    url: "https://www.google.com/alerts/feeds/04903177130703458879/800969132602517673",
    enabled: true,
    skipKeywordFilter: true,
  },
  {
    name: "LinkedIn (Dubai real estate EN)",
    platform: "linkedin",
    // Query: site:linkedin.com/posts ("dubai real estate" OR "dubai marina" OR "business bay" OR "golden visa dubai")
    url: "https://www.google.com/alerts/feeds/04903177130703458879/6084903135039417553",
    enabled: true,
    skipKeywordFilter: true,
  },
  {
    name: "X / Twitter (Dubai EN/AR)",
    platform: "x",
    // Query: site:x.com ("dubai marina" OR "business bay" OR "golden visa dubai" OR "عقارات دبي" OR "الاستثمار في دبي")
    url: "https://www.google.com/alerts/feeds/04903177130703458879/2307117097892381277",
    enabled: true,
    skipKeywordFilter: true,
  },
  {
    name: "Expat.com (Dubai EN/FR)",
    platform: "expat",
    // Query: site:expat.com/forum/ ("dubai" AND ("property" OR "apartment" OR "buy" OR "immobilier" OR "acheter"))
    url: "https://www.google.com/alerts/feeds/04903177130703458879/4995509638868407314",
    enabled: true,
    skipKeywordFilter: false,
  },
  {
    name: "Wertpapier-Forum (DE)",
    platform: "wertpapier",
    // Query: site:wertpapier-forum.de ("dubai" AND ("immobilien" OR "wohnung" OR "investieren" OR "etf"))
    url: "https://www.google.com/alerts/feeds/04903177130703458879/12406421608180579104",
    enabled: true,
    skipKeywordFilter: false,
  },
  {
    name: "Google Alerts (Burj Azizi / Tiger Sky / Burj Binghatti)",
    platform: "web",
    url: "https://www.google.com/alerts/feeds/04903177130703458879/8088532510287878341",
    enabled: true,
    skipKeywordFilter: true,
  },
  {
    name: "Google Alerts (Dubai off-plan / Marina vs Business Bay)",
    platform: "web",
    url: "https://www.google.com/alerts/feeds/04903177130703458879/1268083301459453686",
    enabled: true,
    skipKeywordFilter: true,
  },
  {
    name: "Google Alerts (FR: immobilier Dubaï)",
    platform: "web",
    url: "https://www.google.com/alerts/feeds/04903177130703458879/10868326858264612268",
    enabled: true,
    skipKeywordFilter: true,
  },
  {
    name: "Google Alerts (DE: Dubai Immobilien)",
    platform: "web",
    url: "https://www.google.com/alerts/feeds/04903177130703458879/5501690545581666717",
    enabled: true,
    skipKeywordFilter: true,
  },
];
