import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/ghost", "/ghost/", "/cdn-cgi/"],
      },
      // Explicit allowance for Microsoft Bing & AI Search Engines
      {
        userAgent: [
          "Bingbot",
          "msnbot",
          "BingPreview",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Applebot",
          "Baiduspider",
          "Baiduspider-image",
          "Sogou web spider",
          "360Spider",
        ],
        allow: "/",
        disallow: ["/ghost", "/ghost/", "/cdn-cgi/"],
      },
    ],
    sitemap: [
      "https://dubai-architecture.info/sitemap.xml",
      "https://dubai-architecture.info/sitemap-core.xml",
      "https://dubai-architecture.info/sitemap-buildings.xml",
      "https://dubai-architecture.info/sitemap-districts.xml",
      "https://dubai-architecture.info/sitemap-developers.xml",
    ],
    host: "https://dubai-architecture.info",
  };
}
