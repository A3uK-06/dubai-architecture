/**
 * Localized, concise, SEO- and accessibility-friendly alt text generators
 * for buildings, districts, hero imagery, and UI assets.
 *
 * Guidelines:
 * - Describe what is depicted naturally, ~50-90 chars (well under 125 chars).
 * - Do not stuff height/metrics or repetitive keywords.
 * - Use alt="" directly in JSX for purely decorative background images.
 */

export type AltLang = "en" | "ru" | "ar" | "zh" | "de" | "fr" | "it" | "tr" | "hi" | "ur";

function normLang(lang?: string): AltLang {
  switch (lang) {
    case "ru":
    case "ar":
    case "zh":
    case "de":
    case "fr":
    case "it":
    case "tr":
    case "hi":
    case "ur":
      return lang;
    default:
      return "en";
  }
}

export function getBuildingImageAlt(
  name: string,
  district?: string,
  lang?: string
): string {
  const l = normLang(lang);
  const d = district?.trim();

  if (d) {
    switch (l) {
      case "ru":
        return `${name} — небоскрёб в районе ${d}, Дубай`;
      case "ar":
        return `${name} — ناطحة سحاب في ${d}، دبي`;
      case "zh":
        return `${name} — 位于迪拜 ${d} 的摩天大楼`;
      case "de":
        return `${name} — Wolkenkratzer in ${d}, Dubai`;
      case "fr":
        return `${name} — gratte-ciel à ${d}, Dubaï`;
      case "it":
        return `${name} — grattacielo a ${d}, Dubai`;
      case "tr":
        return `${name} — ${d}, Dubai gökdeleni`;
      case "hi":
        return `${name} — ${d}, दुबई में गगनचुंबी इमारत`;
      case "ur":
        return `${name} — ${d}، دبئی میں فلک بوس عمارت`;
      default:
        return `${name} — skyscraper in ${d}, Dubai`;
    }
  }

  switch (l) {
    case "ru":
      return `${name} — небоскрёб в Дубае`;
    case "ar":
      return `${name} — ناطحة سحاب في دبي`;
    case "zh":
      return `${name} — 迪拜摩天大楼`;
    case "de":
      return `${name} — Wolkenkratzer in Dubai`;
    case "fr":
      return `${name} — gratte-ciel à Dubaï`;
    case "it":
      return `${name} — grattacielo a Dubai`;
    case "tr":
      return `${name} — Dubai gökdeleni`;
    case "hi":
      return `${name} — दुबई में गगनचुंबी इमारत`;
    case "ur":
      return `${name} — دبئی میں فلک بوس عمارت`;
    default:
      return `${name} — skyscraper in Dubai`;
  }
}

export function getDistrictImageAlt(name: string, lang?: string): string {
  switch (normLang(lang)) {
    case "ru":
      return `Панорама района ${name}, Дубай`;
    case "ar":
      return `إطلالة بانورامية على حي ${name}، دبي`;
    case "zh":
      return `迪拜 ${name} 区全景`;
    case "de":
      return `Panoramablick auf ${name}, Dubai`;
    case "fr":
      return `Vue panoramique du quartier ${name}, Dubaï`;
    case "it":
      return `Vista panoramica di ${name}, Dubai`;
    case "tr":
      return `${name} bölgesi panoraması, Dubai`;
    case "hi":
      return `${name}, दुबई का विहंगम दृश्य`;
    case "ur":
      return `${name}، دبئی کا دلکش منظر`;
    default:
      return `Panoramic view of ${name}, Dubai`;
  }
}

export function getQrCodeAlt(lang?: string): string {
  switch (normLang(lang)) {
    case "ru":
      return "QR-код для перехода в WhatsApp";
    case "ar":
      return "رمز QR للانتقال إلى واتساب";
    case "zh":
      return "用于打开 WhatsApp 的二维码";
    case "de":
      return "QR-Code zum Öffnen von WhatsApp";
    case "fr":
      return "Code QR pour ouvrir WhatsApp";
    case "it":
      return "Codice QR per aprire WhatsApp";
    case "tr":
      return "WhatsApp'a geçmek için QR kodu";
    case "hi":
      return "WhatsApp खोलने के लिए QR कोड";
    case "ur":
      return "WhatsApp کھولنے کے لیے QR کوڈ";
    default:
      return "QR code to open WhatsApp";
  }
}
