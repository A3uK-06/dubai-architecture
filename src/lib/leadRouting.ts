import { LeadAttribution } from "./attribution";

export interface LeadData {
  name: string;
  lastName?: string;
  phone: string;
  email?: string;
  propertyType?: string;
  area?: string;
  handoverTimeline?: string;
  budget?: string;
  currency?: string;
  clientCountry?: string;
  contactPreference?: "direct" | "representative" | string;
  communicationPreferences?: string;
  comment?: string;
  targetTower?: string;
  district?: string;
  language: string;
  attribution?: LeadAttribution;
  notes?: string;
  timestamp?: string;
  preferredMessenger?: "whatsapp" | "telegram" | string;
}

export interface LeadRoutingResult {
  agency: string;
  agencyDesk: string;
  delivered: boolean;
  leadId: string;
}

const LEAD_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL || process.env.NEXT_PUBLIC_LEAD_WORKER_URL;
const LEAD_EMAIL_ENDPOINT =
  process.env.NEXT_PUBLIC_LEAD_EMAIL_ENDPOINT || "https://formsubmit.co/ajax/a3uk06@gmail.com";

/**
 * Determines appropriate advisory desk based on client language.
 */
export function determineAgencyDestination(phone: string, language: string): {
  agency: string;
  agencyDesk: string;
} {
  const isRussianLang = language.toLowerCase() === "ru";

  if (isRussianLang) {
    return {
      agency: "Dubai Architecture",
      agencyDesk: "Dubai Architecture Desk (CIS & Eastern Europe)",
    };
  }

  return {
    agency: "Dubai Architecture",
    agencyDesk: "Dubai Architecture Global Desk (International)",
  };
}

/**
 * Dispatches lead to Google Sheets + Email webhook (Apps Script) and saves to local storage.
 */
export async function dispatchLead(lead: LeadData): Promise<LeadRoutingResult> {
  const routing = determineAgencyDestination(lead.phone, lead.language);
  const leadId = `LEAD-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  let delivered = false;

  const fullName = [lead.name, lead.lastName].filter(Boolean).join(" ") || "Не указано";
  const target = lead.targetTower || lead.district || "Общий каталог";
  const budget = [lead.budget, lead.currency].filter(Boolean).join(" ") || "—";
  const attr = lead.attribution || {};

  const tasks: Promise<boolean>[] = [];

  if (LEAD_WEBHOOK_URL) {
    tasks.push(
      fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...lead, leadId }),
      })
        .then((res) => res.ok)
        .catch((err) => {
          console.warn("Lead sheet webhook failed:", err);
          return false;
        })
    );
  }

  if (LEAD_EMAIL_ENDPOINT) {
    tasks.push(
      fetch(LEAD_EMAIL_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Новая заявка Dubai Architecture: ${fullName} (${target})`,
          _template: "table",
          _captcha: "false",
          "Lead ID": leadId,
          Имя: fullName,
          "Телефон / WhatsApp": lead.phone,
          Email: lead.email || "—",
          "Тип сделки": lead.propertyType || "—",
          "Формат / площадь": lead.area || "—",
          "Срок сдачи": lead.handoverTimeline || "—",
          Бюджет: budget,
          "Объект / Район": target,
          Страна: lead.clientCountry || "—",
          "Формат связи": lead.contactPreference || "—",
          "Предпочитаемый мессенджер": lead.preferredMessenger || "—",
          "Удобное время / связь": lead.communicationPreferences || "—",
          Язык: lead.language.toUpperCase(),
          Партнёр: routing.agencyDesk,
          "UTM Source": attr.utm_source || "organic/direct",
          "Посадочная": attr.landing_page || "—",
          Комментарий: lead.comment || "—",
        }),
      })
        .then((res) => res.ok)
        .catch((err) => {
          console.warn("Lead email notification failed:", err);
          return false;
        })
    );
  }

  if (tasks.length > 0) {
    const results = await Promise.all(tasks);
    delivered = results.some(Boolean);
  } else {
    console.info("No lead webhook configured. Lead logged locally:", lead);
  }

  // Local storage retention (fail-safe)
  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(localStorage.getItem("dubai_arch_leads") || "[]");
      existing.push({
        ...lead,
        leadId,
        routing,
        delivered,
        timestamp: lead.timestamp || new Date().toISOString(),
      });
      localStorage.setItem("dubai_arch_leads", JSON.stringify(existing));
    } catch (e) {
      console.warn("Could not write lead to localStorage", e);
    }
  }

  return {
    agency: routing.agency,
    agencyDesk: routing.agencyDesk,
    delivered,
    leadId,
  };
}
