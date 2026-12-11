/**
 * @OnlyCurrentDoc
 *
 * Google Apps Script Web App — Dubai Architecture Lead Receiver
 *
 * Uses @OnlyCurrentDoc (minimal permission: only this single spreadsheet,
 * no Gmail/Drive-wide scope) so Google never blocks authorization.
 *
 * For instant email notifications to a3uk06@gmail.com:
 * In the Google Sheet -> Tools -> Notification settings -> Edit notifications
 * -> "Any changes are made" + "Email - right away".
 */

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

    return ContentService.createTextOutput(JSON.stringify({ ok: true, leadId: leadId })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
