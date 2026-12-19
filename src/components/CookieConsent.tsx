"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import { isRtlLanguage } from "@/i18n/languages";
import { COOKIE_CONSENT_COPY } from "@/data/localizedCookieConsent";
import { getCookieConsent, setCookieConsent } from "@/lib/cookieConsent";

export default function CookieConsent() {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const copy = COOKIE_CONSENT_COPY[lang] ?? COOKIE_CONSENT_COPY.en;
  const isRtl = isRtlLanguage(lang);

  const handleChoice = (choice: "accepted" | "declined") => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={copy.title}
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4 pointer-events-none"
    >
      <div className="mx-auto max-w-4xl pointer-events-auto rounded-2xl bg-[#0F172A]/95 backdrop-blur-md text-white border border-white/10 shadow-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#C5A059] shrink-0"
              aria-hidden="true"
            />
            <h2 className="text-sm font-semibold tracking-tight text-white">
              {copy.title}
            </h2>
          </div>
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300">
            {copy.description}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice("declined")}
            className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-medium text-slate-200 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.decline}
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#8C6A48] hover:bg-[#a07b55] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
          >
            {copy.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
