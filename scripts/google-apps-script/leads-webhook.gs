/**
 * Google Apps Script Web App — Dubai Architecture Lead Receiver
 *
 * Attach this script to the Google Sheet:
 * "Dubai Architecture — Лиды" (ID: 1Fnk82xKDUWKdxBdJbYdf6m115Gc8pw48p7GBPACvwG8)
 *
 * Setup (1 minute):
 * 1. Open the sheet -> Extensions -> Apps Script
 * 2. Paste this entire file and save
 * 3. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me (a3uk06@gmail.com)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
 * 5. Add it to GitHub repo Secrets/Variables as NEXT_PUBLIC_LEAD_WEBHOOK_URL (and .env.local)
 */

const OWNER_EMAIL = "a3uk06@gmail.com";

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const nowDubai = Utilities.formatDate(new Date(), "Asia/Dubai", "yyyy-MM-dd HH:mm:ss");

    const fullName = [data.name, data.lastName].filter(Boolean).join(" ") || "Не указано";
    const phone = data.phone || "";
    const email = data.email || "";
    const budget = [data.budget, data.currency].filter(Boolean).join(" ") || "";
    const target = data.targetTower || data.district || "Общий каталог";
    const language = String(data.language || "en").toUpperCase();
    const leadId = data.leadId || "LEAD-" + Date.now();
    const attr = data.attribution || {};

    // Determine partner routing (Whitewill for RU/CIS, Metropolitan for International)
    const cleanPhone = String(phone).replace(/[^\d+]/g, "");
    const isRuPhone =
      cleanPhone.startsWith("+7") ||
      (cleanPhone.startsWith("7") && cleanPhone.length === 11) ||
      (cleanPhone.startsWith("8") && cleanPhone.length === 11);
    const isRuLang = language === "RU";

    const partner =
      isRuPhone || (isRuLang && !cleanPhone.startsWith("+971"))
        ? "Whitewill"
        : "Metropolitan Premium Properties";
    const desk =
      partner === "Whitewill"
        ? "Whitewill (RU / CIS Desk)"
        : "Metropolitan International Desk";

    const extraNotes = [
      data.propertyType ? "Тип: " + data.propertyType : "",
      data.area ? "Площадь: " + data.area : "",
      data.handoverTimeline ? "Срок сдачи: " + data.handoverTimeline : "",
      data.clientCountry ? "Страна: " + data.clientCountry : "",
      data.preferredMessenger ? "Мессенджер: " + data.preferredMessenger : "",
      data.comment || "",
    ]
      .filter(Boolean)
      .join(" | ");

    sheet.appendRow([
      nowDubai,
      leadId,
      fullName,
      phone,
      email,
      budget,
      target,
      language,
      partner,
      desk,
      attr.utm_source || "organic/direct",
      attr.utm_campaign || "",
      attr.utm_medium || "",
      attr.landing_page || "",
      extraNotes,
      "Новая",
    ]);

    const subject = "Новая заявка Dubai Architecture: " + fullName + " (" + target + ")";
    const htmlBody =
      "<h2>Новая заявка с сайта dubai-architecture.info</h2>" +
      "<table border='1' cellpadding='6' cellspacing='0' style='border-collapse:collapse;font-family:sans-serif;font-size:14px;'>" +
      "<tr><td><b>Дата (Dubai)</b></td><td>" + nowDubai + "</td></tr>" +
      "<tr><td><b>Lead ID</b></td><td>" + leadId + "</td></tr>" +
      "<tr><td><b>Имя</b></td><td>" + fullName + "</td></tr>" +
      "<tr><td><b>Телефон / WhatsApp</b></td><td>" + phone + "</td></tr>" +
      "<tr><td><b>Email</b></td><td>" + (email || "—") + "</td></tr>" +
      "<tr><td><b>Бюджет</b></td><td>" + (budget || "—") + "</td></tr>" +
      "<tr><td><b>Объект / Район</b></td><td>" + target + "</td></tr>" +
      "<tr><td><b>Язык</b></td><td>" + language + "</td></tr>" +
      "<tr><td><b>Партнёр</b></td><td><b>" + partner + "</b> (" + desk + ")</td></tr>" +
      "<tr><td><b>UTM Source / Campaign</b></td><td>" + (attr.utm_source || "organic/direct") + " / " + (attr.utm_campaign || "—") + "</td></tr>" +
      "<tr><td><b>Посадочная</b></td><td>" + (attr.landing_page || "—") + "</td></tr>" +
      "<tr><td><b>Комментарий</b></td><td>" + (extraNotes || "—") + "</td></tr>" +
      "</table>" +
      "<p style='margin-top:16px;'><a href='" + SpreadsheetApp.getActiveSpreadsheet().getUrl() + "'>Открыть таблицу лидов</a></p>";

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: subject,
      htmlBody: htmlBody,
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true, leadId: leadId })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
