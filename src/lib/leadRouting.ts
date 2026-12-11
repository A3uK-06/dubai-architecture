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

  if (LEAD_WEBHOOK_URL) {
    try {
      const response = await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...lead, leadId }),
      });
      if (response.ok) {
        delivered = true;
      } else {
        console.warn("Lead webhook returned non-OK status:", response.status);
      }
    } catch (err) {
      console.warn("Lead webhook failed:", err);
    }
  } else {
    console.info(
      "NEXT_PUBLIC_LEAD_WEBHOOK_URL is not configured. Lead logged locally:",
      lead
    );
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
