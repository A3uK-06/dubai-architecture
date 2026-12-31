"use client";

import React, { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/context/LangContext";
import { getQrCodeAlt } from "@/lib/imageAlt";
import { getAttributionData } from "@/lib/attribution";
import { dispatchLead } from "@/lib/leadRouting";
import { trackEvent } from "@/lib/analytics";
import { getQuizTranslation, getPopularCountries, getQuizErrors } from "@/data/localizedQuiz";

interface PropertyQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetTower?: string;
}

const CURRENCIES = [
  { code: "USD", symbol: "$" },
  { code: "AED", symbol: "AED" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
  { code: "RUB", symbol: "₽" },
  { code: "OMR", symbol: "OMR" },
];

const QUICK_BUDGETS: Record<string, string[]> = {
  USD: ["300K – 700K", "700K – 1.5M", "1.5M – 3M", "3M – 7M", "7M – 15M", "15M+"],
  AED: ["1M – 2.5M", "2.5M – 5M", "5M – 10M", "10M – 25M", "25M – 50M", "50M+"],
  EUR: ["280K – 650K", "650K – 1.4M", "1.4M – 2.8M", "2.8M – 6.5M", "6.5M – 14M", "14M+"],
  GBP: ["240K – 550K", "550K – 1.2M", "1.2M – 2.4M", "2.4M – 5.5M", "5.5M – 12M", "12M+"],
  RUB: ["30M – 70M", "70M – 150M", "150M – 300M", "300M – 700M", "700M+"],
  OMR: ["115K – 270K", "270K – 580K", "580K – 1.15M", "1.15M – 2.7M", "2.7M+"],
};

const LANGUAGES = [
  { code: "ru", name: "Русский" },
  { code: "en", name: "English" },
  { code: "ar", name: "العربية" },
  { code: "zh", name: "中文" },
  { code: "de", name: "Deutsch" },
  { code: "fr", name: "Français" },
  { code: "it", name: "Italiano" },
  { code: "tr", name: "Türkçe" },
  { code: "hi", name: "हिन्दी" },
  { code: "ur", name: "اردو" },
];



export default function PropertyQuizModal({ isOpen, onClose, targetTower }: PropertyQuizModalProps) {
  const { lang: siteLang, isRtl } = useLang();
  const tq = getQuizTranslation(siteLang);

  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState("");
  const [area, setArea] = useState("");
  const [handoverTimeline, setHandoverTimeline] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [budget, setBudget] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>(siteLang || "ru");
  const countries = getPopularCountries(siteLang);
  const quizErrors = getQuizErrors(siteLang);
  const [clientCountry, setClientCountry] = useState(countries[0]);
  const [customCountry, setCustomCountry] = useState("");

  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contactPreference, setContactPreference] = useState<"direct" | "representative">("direct");
  const [commPreferences, setCommPreferences] = useState("");
  const [comment, setComment] = useState("");
  const [selectedMessenger, setSelectedMessenger] = useState<"whatsapp" | "telegram">("whatsapp");
  const [submittedMessenger, setSubmittedMessenger] = useState<"whatsapp" | "telegram">("whatsapp");
  const [messengerStatusMsg, setMessengerStatusMsg] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const handleCloseModal = useCallback(() => {
    setStep(1);
    setIsCompleted(false);
    setErrorMsg("");
    setMessengerStatusMsg("");
    setSelectedMessenger("whatsapp");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      trackEvent("quiz_open", { location: window.location.pathname });
    }
  }, [isOpen]);

  // Close on Escape key & lock background body scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleCloseModal]);

  if (!isOpen || !mounted) return null;

  const propertyTypeItems = [
    { id: "primary", icon: "🏗️", ...tq.propertyTypes.primary },
    { id: "secondary_buy", icon: "🔑", ...tq.propertyTypes.secondary_buy },
    { id: "secondary_sell", icon: "🏷️", ...tq.propertyTypes.secondary_sell },
    { id: "rent", icon: "🏡", ...tq.propertyTypes.rent },
    { id: "commercial", icon: "🏢", ...tq.propertyTypes.commercial },
  ];

  const areaItems = [
    { id: "studio", label: tq.areaOptions.studio },
    { id: "twoBed", label: tq.areaOptions.twoBed },
    { id: "threeBed", label: tq.areaOptions.threeBed },
    { id: "penthouse", label: tq.areaOptions.penthouse },
    { id: "any", label: tq.areaOptions.any },
  ];

  const handoverItems = [
    { id: "ready", label: tq.handoverOptions.ready },
    { id: "nearFuture", label: tq.handoverOptions.nearFuture },
    { id: "midFuture", label: tq.handoverOptions.midFuture },
    { id: "longTerm", label: tq.handoverOptions.longTerm },
    { id: "any", label: tq.handoverOptions.any },
  ];

  const handleNextStep = () => {
    setErrorMsg("");
    if (step === 1) {
      if (!propertyType) {
        setErrorMsg(quizErrors.selectType);
        return;
      }
      trackEvent("quiz_step_1_complete", { propertyType });
      setStep(2);
    } else if (step === 2) {
      if (!area) {
        setErrorMsg(quizErrors.selectArea);
        return;
      }
      trackEvent("quiz_step_2_complete", { area, handoverTimeline });
      setStep(3);
    } else if (step === 3) {
      if (!budget.trim()) {
        setErrorMsg(quizErrors.enterBudget);
        return;
      }
      trackEvent("quiz_step_3_complete", { budget, currency });
      setStep(4);
    } else if (step === 4) {
      const isOther = clientCountry.includes("Other") || clientCountry.startsWith("Другая страна");
      const finalCountry = isOther ? customCountry.trim() : clientCountry;
      if (!finalCountry) {
        setErrorMsg(quizErrors.enterCountry);
        return;
      }
      trackEvent("quiz_step_4_complete", { country: finalCountry, language: selectedLanguage });
      setStep(5);
    }
  };

  const handleSubmit = async (e?: React.FormEvent, messengerOverride?: "whatsapp" | "telegram") => {
    if (e) e.preventDefault();
    setErrorMsg("");

    const targetMessenger = messengerOverride || selectedMessenger;

    if (!name.trim()) {
      setErrorMsg(quizErrors.enterName);
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      setErrorMsg(quizErrors.enterPhone);
      return;
    }

    setIsSubmitting(true);
    setSubmittedMessenger(targetMessenger);

    const isOther = clientCountry.includes("Other") || clientCountry.startsWith("Другая страна");
    const finalCountry = isOther ? customCountry.trim() : clientCountry;
    const finalPropertyTypeObj = propertyTypeItems.find((p) => p.id === propertyType);
    const finalAreaObj = areaItems.find((a) => a.id === area);
    const finalHandoverObj = handoverItems.find((h) => h.id === handoverTimeline);
    const attribution = getAttributionData();

    try {
      await dispatchLead({
        name: name.trim(),
        lastName: lastName.trim() || undefined,
        phone: phone.trim(),
        email: email.trim() || undefined,
        propertyType: finalPropertyTypeObj?.label || propertyType,
        area: finalAreaObj?.label || area,
        handoverTimeline: finalHandoverObj?.label || handoverTimeline || undefined,
        budget: budget.trim(),
        currency,
        clientCountry: finalCountry,
        contactPreference,
        communicationPreferences: commPreferences.trim() || undefined,
        comment: comment.trim() || undefined,
        targetTower,
        language: selectedLanguage,
        attribution,
        timestamp: new Date().toISOString(),
        preferredMessenger: targetMessenger,
      });

      trackEvent("quiz_complete", {
        propertyType,
        area,
        budget,
        currency,
        country: finalCountry,
        language: selectedLanguage,
        contactPreference,
        preferredMessenger: targetMessenger,
      });

      setIsCompleted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : (siteLang === "ru" ? "Не удалось отправить заявку. Попробуйте еще раз." : "Failed to submit request. Please try again.");
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildSummaryText = () => {
    const isOther = clientCountry.includes("Other") || clientCountry.startsWith("Другая страна");
    const finalCountry = isOther ? customCountry.trim() : clientCountry;
    const finalPropertyTypeLabel = propertyTypeItems.find((p) => p.id === propertyType)?.label || propertyType;
    const finalAreaLabel = areaItems.find((a) => a.id === area)?.label || area;
    const finalHandoverLabel = handoverItems.find((h) => h.id === handoverTimeline)?.label || handoverTimeline;
    const finalLangName = LANGUAGES.find((l) => l.code === selectedLanguage)?.name || selectedLanguage.toUpperCase();
    const fullName = [name.trim(), lastName.trim()].filter(Boolean).join(" ");
    const contactPrefLabel =
      contactPreference === "representative"
        ? (siteLang === "ru" ? "Через представителя" : "Via representative")
        : (siteLang === "ru" ? "Напрямую" : "Direct");

    const waLabels = (
      {
        ru: {
          greeting: "Здравствуйте! Я оставил заявку на подбор недвижимости на сайте Dubai Architecture.",
          tower: "Объект",
          customSelection: "Персональный подбор",
          type: "Тип сделки",
          area: "Формат / площадь",
          handover: "Срок сдачи",
          budget: "Бюджет",
          country: "Страна",
          lang: "Язык общения",
          name: "Имя",
          phone: "Телефон",
          contactPref: "Формат связи",
          commPref: "Удобное время / связь",
          comment: "Комментарий",
        },
        en: {
          greeting: "Hello! I submitted a property inquiry on Dubai Architecture.",
          tower: "Tower",
          customSelection: "Custom selection",
          type: "Type",
          area: "Format / area",
          handover: "Handover",
          budget: "Budget",
          country: "Country",
          lang: "Language",
          name: "Name",
          phone: "Phone",
          contactPref: "Contact mode",
          commPref: "Preferred time / channel",
          comment: "Comment",
        },
      } as const
    )[siteLang === "ru" ? "ru" : "en"];

    const lines = [
      waLabels.greeting,
      `${waLabels.tower}: ${targetTower || waLabels.customSelection}`,
      finalPropertyTypeLabel ? `${waLabels.type}: ${finalPropertyTypeLabel}` : "",
      finalAreaLabel ? `${waLabels.area}: ${finalAreaLabel}` : "",
      finalHandoverLabel ? `${waLabels.handover}: ${finalHandoverLabel}` : "",
      budget ? `${waLabels.budget}: ${budget.trim()} ${currency}` : "",
      finalCountry ? `${waLabels.country}: ${finalCountry}` : "",
      finalLangName ? `${waLabels.lang}: ${finalLangName}` : "",
      fullName ? `${waLabels.name}: ${fullName}` : "",
      phone.trim() ? `${waLabels.phone}: ${phone.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
      `${waLabels.contactPref}: ${contactPrefLabel}`,
      commPreferences.trim() ? `${waLabels.commPref}: ${commPreferences.trim()}` : "",
      comment.trim() ? `${waLabels.comment}: ${comment.trim()}` : "",
    ];

    return encodeURIComponent(lines.filter(Boolean).join("\n"));
  };

  const buildQrSummaryText = () => {
    const fullName = [name.trim(), lastName.trim()].filter(Boolean).join(" ");
    const labels = siteLang === "ru"
      ? {
          ru: {
            title: "Заявка Dubai Architecture",
            tower: "Объект",
            type: "Тип",
            budget: "Бюджет",
            name: "Имя",
            phone: "Тел",
          },
        }.ru
      : {
          title: "Dubai Architecture Inquiry",
          tower: "Tower",
          type: "Type",
          budget: "Budget",
          name: "Name",
          phone: "Phone",
        };
    const lines = [
      labels.title,
      targetTower ? `${labels.tower}: ${targetTower}` : "",
      propertyType ? `${labels.type}: ${propertyTypeItems.find((p) => p.id === propertyType)?.label || propertyType}` : "",
      budget ? `${labels.budget}: ${budget.trim()} ${currency}` : "",
      fullName ? `${labels.name}: ${fullName}` : "",
      phone.trim() ? `${labels.phone}: ${phone.trim()}` : "",
    ];
    return encodeURIComponent(lines.filter(Boolean).join("\n"));
  };

  const handleMessengerClick = (channel: "whatsapp" | "telegram") => {
    trackEvent("quiz_messenger_click", { channel });
    const envWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "79184263387";
    const envTelegram = process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "NZT48_LA";

    const summaryText = buildSummaryText();

    if (channel === "whatsapp" && envWhatsApp && envWhatsApp !== "971500000000") {
      window.open(`https://wa.me/${envWhatsApp}?text=${summaryText}`, "_blank");
    } else if (channel === "telegram" && envTelegram && envTelegram !== "sample") {
      window.open(`https://t.me/${envTelegram}?text=${summaryText}`, "_blank");
    } else {
      setMessengerStatusMsg(
        channel === "whatsapp"
          ? (siteLang === "ru" ? "✅ Заявка зафиксирована! Консультант свяжется с вами в WhatsApp по указанному номеру." : "✅ Request recorded! An advisor will reach you via WhatsApp at your number.")
          : (siteLang === "ru" ? "✅ Заявка зафиксирована! Консультант свяжется с вами в Telegram по указанному номеру." : "✅ Request recorded! An advisor will reach you via Telegram at your number.")
      );
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tq.modalTitle}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden text-[#0F172A] flex flex-col max-h-[92vh] my-auto ${isRtl ? "text-right" : "text-left"}`}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#F1F5F9] bg-[#FAFAFA] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0F172A] text-amber-400 flex items-center justify-center font-bold text-lg shadow-md shrink-0">
              🏛️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg text-[#0F172A] font-heading">
                  {tq.modalTitle}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#8C6A48]/15 text-[#8C6A48] border border-[#8C6A48]/30">
                  {tq.modalBadge}
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                {targetTower ? `${targetTower}` : tq.modalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer text-base font-bold shadow-xs active:scale-95"
            aria-label={siteLang === "ru" ? "Закрыть окно" : "Close window"}
            title={siteLang === "ru" ? "Закрыть" : "Close"}
          >
            ✕
          </button>
        </div>

        {/* Progress Bar (if not completed) */}
        {!isCompleted && (
          <div
            className="w-full bg-white flex items-center gap-1.5 shrink-0"
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={5}
            aria-label={tq.stepIndicator(step, 5)}
          >
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 transition-all duration-300 ${
                  s <= step ? "bg-[#8C6A48]" : "bg-[#E2E8F0]"
                }`}
              />
            ))}
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-medium">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* STEP 1: PROPERTY TYPE */}
          {!isCompleted && step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase">
                  {tq.stepIndicator(1, 5)}
                </span>
                <h4 className="text-xl font-bold text-[#0F172A]">
                  {tq.step1Title} <span className="text-rose-500">*</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#64748B]">{tq.step1Subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {propertyTypeItems.map((t) => {
                  const isSelected = propertyType === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPropertyType(t.id)}
                      className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer ${
                        isSelected
                          ? "border-[#8C6A48] bg-[#FDFBF7] shadow-sm ring-1 ring-[#8C6A48]"
                          : "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <span className="text-2xl mt-0.5">{t.icon}</span>
                      <div className="flex-1">
                        <div className="font-bold text-sm sm:text-base text-[#0F172A] flex items-center justify-between">
                          {t.label}
                          {isSelected && <span className="text-[#8C6A48] text-lg font-bold">✓</span>}
                        </div>
                        <p className="text-xs text-[#64748B] mt-0.5">{t.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!propertyType}
                  className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-40 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  {tq.nextBtn}
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: AREA & HANDOVER TIMELINE (NEW!) */}
          {!isCompleted && step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase">
                  {tq.stepIndicator(2, 5)}
                </span>
                <h4 className="text-xl font-bold text-[#0F172A]">
                  {tq.step2Title}
                </h4>
                <p className="text-xs sm:text-sm text-[#64748B]">{tq.step2Subtitle}</p>
              </div>

              {/* Area Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.areaLabel} <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {areaItems.map((a) => {
                    const isSelected = area === a.id;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setArea(a.id)}
                        className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "border-[#8C6A48] bg-[#FDFBF7] text-[#8C6A48] ring-1 ring-[#8C6A48]"
                            : "border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span>{a.label}</span>
                        {isSelected && <span className="font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Handover Timeline Selection */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.handoverLabel} <span className="text-stone-400 font-normal">{tq.optionalLabel}</span>
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {handoverItems.map((h) => {
                    const isSelected = handoverTimeline === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setHandoverTimeline(h.id)}
                        className={`text-left p-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "border-[#8C6A48] bg-[#FDFBF7] text-[#8C6A48] ring-1 ring-[#8C6A48]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span>{h.label}</span>
                        {isSelected && <span className="font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-[#475569] font-bold text-xs hover:bg-[#F8FAFC] transition-all cursor-pointer"
                >
                  {tq.backBtn}
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!area}
                  className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-40 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  {tq.nextBtn}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: BUDGET & CURRENCY */}
          {!isCompleted && step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase">
                  {tq.stepIndicator(3, 5)}
                </span>
                <h4 className="text-xl font-bold text-[#0F172A]">
                  {tq.step3Title} <span className="text-rose-500">*</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#64748B]">{tq.step3Subtitle}</p>
              </div>

              {/* Currency Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.currencyLabel} <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {CURRENCIES.map((c) => {
                    const isSelected = currency === c.code;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCurrency(c.code);
                          setBudget("");
                        }}
                        className={`py-2.5 px-3 rounded-xl border text-center font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#8C6A48] bg-[#8C6A48] text-white shadow-sm"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        {c.symbol} {c.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Budget Chips */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.quickBudgetLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(QUICK_BUDGETS[currency] || QUICK_BUDGETS.USD).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={`py-2 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        budget === b
                          ? "border-[#8C6A48] bg-[#FDFBF7] text-[#8C6A48] ring-1 ring-[#8C6A48]"
                          : "border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {b} {currency}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Budget Input */}
              <div className="space-y-2 pt-1">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.exactBudgetLabel} <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[#64748B]">
                    {CURRENCIES.find((c) => c.code === currency)?.symbol || "$"}
                  </span>
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={tq.budgetPlaceholder}
                    className="w-full pl-10 pr-16 py-3 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] font-semibold text-sm focus:border-[#8C6A48] focus:ring-1 focus:ring-[#8C6A48] outline-none transition-all"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#94A3B8]">
                    {currency}
                  </span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-[#475569] font-bold text-xs hover:bg-[#F8FAFC] transition-all cursor-pointer"
                >
                  {tq.backBtn}
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!budget.trim()}
                  className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-40 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  {tq.nextBtn}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: LANGUAGE & COUNTRY */}
          {!isCompleted && step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase">
                  {tq.stepIndicator(4, 5)}
                </span>
                <h4 className="text-xl font-bold text-[#0F172A]">
                  {tq.step4Title} <span className="text-rose-500">*</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#64748B]">{tq.step4Subtitle}</p>
              </div>

              {/* Language Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.languageLabel} <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setSelectedLanguage(l.code)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        selectedLanguage === l.code
                          ? "border-[#8C6A48] bg-[#FDFBF7] text-[#8C6A48] ring-1 ring-[#8C6A48]"
                          : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client Country */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.countryLabel} <span className="text-rose-500">*</span>
                </label>
                <select
                  value={clientCountry}
                  onChange={(e) => setClientCountry(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] font-medium text-sm focus:border-[#8C6A48] focus:ring-1 focus:ring-[#8C6A48] outline-none transition-all cursor-pointer"
                >
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                {(clientCountry.includes("Other") || clientCountry.startsWith("Другая страна")) && (
                  <input
                    type="text"
                    value={customCountry}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    placeholder={tq.otherCountryPlaceholder}
                    className="w-full mt-2 px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm focus:border-[#8C6A48] outline-none"
                  />
                )}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-[#475569] font-bold text-xs hover:bg-[#F8FAFC] transition-all cursor-pointer"
                >
                  {tq.backBtn}
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  {tq.nextBtn}
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: CONTACTS & PREFERENCES */}
          {!isCompleted && step === 5 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#8C6A48] tracking-wider uppercase">
                  {tq.stepIndicator(5, 5)}
                </span>
                <h4 className="text-xl font-bold text-[#0F172A]">{tq.step5Title}</h4>
                <p className="text-xs sm:text-sm text-[#64748B]">{tq.step5Subtitle}</p>
              </div>

              {/* Names Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#475569]">
                    {tq.nameLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={tq.namePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm focus:border-[#8C6A48] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#64748B]">
                    {tq.lastNameLabel} <span className="text-xs font-normal text-stone-400">{tq.optionalLabel}</span>
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={tq.lastNamePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm focus:border-[#8C6A48] outline-none"
                  />
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#475569]">
                    {tq.phoneLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={tq.phonePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm font-mono focus:border-[#8C6A48] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#64748B]">
                    {tq.emailLabel} <span className="text-xs font-normal text-stone-400">{tq.optionalLabel}</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="investor@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-sm focus:border-[#8C6A48] outline-none"
                  />
                </div>
              </div>

              {/* Contact Preference */}
              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-bold text-[#475569]">
                  {tq.contactPrefLabel} <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setContactPreference("direct")}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                      contactPreference === "direct"
                        ? "border-[#8C6A48] bg-[#FDFBF7] text-[#8C6A48] ring-1 ring-[#8C6A48]"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span>{tq.contactDirect}</span>
                    {contactPreference === "direct" && <span>✓</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactPreference("representative")}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                      contactPreference === "representative"
                        ? "border-[#8C6A48] bg-[#FDFBF7] text-[#8C6A48] ring-1 ring-[#8C6A48]"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span>{tq.contactRep}</span>
                    {contactPreference === "representative" && <span>✓</span>}
                  </button>
                </div>
              </div>

              {/* Communication Timing & Preferences (NEW!) */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#64748B]">
                  {tq.commPreferencesLabel} <span className="text-xs font-normal text-stone-400">{tq.optionalLabel}</span>
                </label>
                <input
                  type="text"
                  value={commPreferences}
                  onChange={(e) => setCommPreferences(e.target.value)}
                  placeholder={tq.commPreferencesPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-xs sm:text-sm focus:border-[#8C6A48] outline-none"
                />
              </div>

              {/* General Comment */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#64748B]">
                  {tq.commentLabel} <span className="text-xs font-normal text-stone-400">{tq.optionalLabel}</span>
                </label>
                <textarea
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={tq.commentPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-xs sm:text-sm focus:border-[#8C6A48] outline-none"
                />
              </div>

              {/* Messenger Destination for Dossier & Consultation */}
              <div className="space-y-2 pt-1">
                <label className="text-xs font-bold text-[#475569] uppercase tracking-wider block">
                  {tq.messengerChoiceLabel} <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* WhatsApp Option (Primary) */}
                  <button
                    type="button"
                    onClick={() => setSelectedMessenger("whatsapp")}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      selectedMessenger === "whatsapp"
                        ? "border-[#25D366] bg-[#25D366]/10 ring-2 ring-[#25D366]"
                        : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md">
                        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.49 0-2.95-.4-4.22-1.16l-.3-.18-3.13.82.84-3.05-.2-.31a8.17 8.17 0 0 1-1.26-4.36c0-4.52 3.68-8.2 8.2-8.2 2.19 0 4.25.85 5.8 2.4 1.55 1.55 2.4 3.61 2.4 5.8 0 4.52-3.68 8.2-8.2 8.24zm4.49-6.15c-.25-.12-1.46-.72-1.68-.81-.23-.08-.39-.12-.56.12-.17.25-.65.81-.8 1-.15.19-.3.21-.55.08-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.68.46-.05 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3z" />
                        </svg>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs sm:text-sm text-[#0F172A]">WhatsApp</span>
                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-[#25D366] text-white uppercase tracking-wider">
                            {siteLang === "ru" ? "Основной" : "Primary"}
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-[#64748B]">
                          {siteLang === "ru" ? "Консультация брокера в мессенджере" : "Direct broker message"}
                        </p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                      selectedMessenger === "whatsapp"
                        ? "border-[#25D366] bg-[#25D366] text-white"
                        : "border-[#CBD5E1] bg-white text-transparent"
                    }`}>
                      ✓
                    </div>
                  </button>

                  {/* Telegram Option */}
                  <button
                    type="button"
                    onClick={() => setSelectedMessenger("telegram")}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      selectedMessenger === "telegram"
                        ? "border-[#229ED9] bg-[#229ED9]/10 ring-2 ring-[#229ED9]"
                        : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#229ED9] text-white flex items-center justify-center shrink-0 shadow-md">
                        <svg className="w-5 h-5 fill-white -ml-0.5" viewBox="0 0 24 24">
                          <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701v.001l-.316 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.432z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold text-xs sm:text-sm text-[#0F172A]">Telegram</span>
                        <p className="text-[10px] sm:text-[11px] text-[#64748B]">
                          {siteLang === "ru" ? "Консультация брокера в мессенджере" : "Direct broker message"}
                        </p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                      selectedMessenger === "telegram"
                        ? "border-[#229ED9] bg-[#229ED9] text-white"
                        : "border-[#CBD5E1] bg-white text-transparent"
                    }`}>
                      ✓
                    </div>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-[#475569] font-bold text-xs hover:bg-[#F8FAFC] transition-all cursor-pointer text-center"
                >
                  {tq.backBtn}
                </button>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  {/* Primary WhatsApp Submit */}
                  <button
                    type="button"
                    onClick={() => handleSubmit(undefined, "whatsapp")}
                    disabled={isSubmitting || !name.trim() || !phone.trim()}
                    className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      selectedMessenger === "whatsapp"
                        ? "bg-[#25D366] hover:bg-[#20bd5a] text-white ring-2 ring-[#25D366]/40 shadow-lg"
                        : "bg-[#25D366] hover:bg-[#20bd5a] text-white opacity-90"
                    } disabled:opacity-40`}
                  >
                    <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.49 0-2.95-.4-4.22-1.16l-.3-.18-3.13.82.84-3.05-.2-.31a8.17 8.17 0 0 1-1.26-4.36c0-4.52 3.68-8.2 8.2-8.2 2.19 0 4.25.85 5.8 2.4 1.55 1.55 2.4 3.61 2.4 5.8 0 4.52-3.68 8.2-8.2 8.24zm4.49-6.15c-.25-.12-1.46-.72-1.68-.81-.23-.08-.39-.12-.56.12-.17.25-.65.81-.8 1-.15.19-.3.21-.55.08-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.68.46-.05 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3z" />
                    </svg>
                    <span>
                      {isSubmitting && submittedMessenger === "whatsapp"
                        ? tq.submittingBtn
                        : tq.whatsappBtn}
                    </span>
                  </button>

                  {/* Secondary Telegram Submit */}
                  <button
                    type="button"
                    onClick={() => handleSubmit(undefined, "telegram")}
                    disabled={isSubmitting || !name.trim() || !phone.trim()}
                    className={`px-4 py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      selectedMessenger === "telegram"
                        ? "bg-[#229ED9] hover:bg-[#1e8ec3] text-white ring-2 ring-[#229ED9]/40 shadow-lg"
                        : "bg-[#229ED9] hover:bg-[#1e8ec3] text-white opacity-90"
                    } disabled:opacity-40`}
                  >
                    <svg className="w-5 h-5 fill-white -ml-0.5 shrink-0" viewBox="0 0 24 24">
                      <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701v.001l-.316 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.432z" />
                    </svg>
                    <span>
                      {isSubmitting && submittedMessenger === "telegram"
                        ? tq.submittingBtn
                        : tq.telegramBtn}
                    </span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* STEP 6: SUCCESS & MESSENGER SELECTION */}
          {isCompleted && (
            <div className="py-6 text-center space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto shadow-inner">
                ✓
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-bold text-[#0F172A] font-heading">
                  {tq.successTitle}
                </h4>
                <p className="text-sm text-[#64748B] max-w-md mx-auto">
                  {tq.successSubtitle}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] max-w-md mx-auto text-left text-xs space-y-1.5 font-medium text-[#475569]">
                <div>• <span className="font-bold">{tq.summaryClient}:</span> {name} {lastName} ({clientCountry})</div>
                <div>• <span className="font-bold">{tq.summaryCategory}:</span> {propertyTypeItems.find((p) => p.id === propertyType)?.label}</div>
                <div>• <span className="font-bold">{tq.summaryArea}:</span> {areaItems.find((a) => a.id === area)?.label}</div>
                <div>• <span className="font-bold">{tq.summaryBudget}:</span> {budget} {currency}</div>
                <div>• <span className="font-bold">{tq.summaryContact}:</span> {contactPreference === "representative" ? tq.contactRep : tq.contactDirect} ({submittedMessenger === "telegram" ? "Telegram" : "WhatsApp"})</div>
              </div>

              {messengerStatusMsg && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold max-w-md mx-auto">
                  {messengerStatusMsg}
                </div>
              )}

              {/* Action Buttons: WhatsApp (Primary) & Telegram (Secondary) */}
              <div className="pt-2 space-y-3 max-w-md mx-auto">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8C6A48]">
                  {tq.messengerChoiceLabel}
                </p>

                {/* Unified WhatsApp Card: Primary Button + Desktop QR Code */}
                <div className="rounded-2xl border-2 border-[#25D366]/40 bg-[#25D366]/[0.06] p-3.5 sm:p-4 space-y-3.5">
                  <a
                    href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "79184263387"}?text=${buildSummaryText()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("quiz_messenger_click", { channel: "whatsapp" })}
                    className="w-full py-4 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01] active:scale-95 cursor-pointer"
                  >
                    <svg className="w-6 h-6 fill-white shrink-0" viewBox="0 0 24 24">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.49 0-2.95-.4-4.22-1.16l-.3-.18-3.13.82.84-3.05-.2-.31a8.17 8.17 0 0 1-1.26-4.36c0-4.52 3.68-8.2 8.2-8.2 2.19 0 4.25.85 5.8 2.4 1.55 1.55 2.4 3.61 2.4 5.8 0 4.52-3.68 8.2-8.2 8.24zm4.49-6.15c-.25-.12-1.46-.72-1.68-.81-.23-.08-.39-.12-.56.12-.17.25-.65.81-.8 1-.15.19-.3.21-.55.08-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.68.46-.05 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3z" />
                    </svg>
                    <span>{tq.whatsappBtn}</span>
                  </a>

                  {/* Desktop-only QR Code with WhatsApp Badge in Center */}
                  <div className="hidden sm:flex items-center gap-4 pt-3 border-t border-[#25D366]/20 text-left">
                    <div className="relative w-[104px] h-[104px] rounded-xl bg-white border border-[#25D366]/30 shadow-xs shrink-0 p-1 flex items-center justify-center">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?ecc=M&size=200x200&margin=6&data=${encodeURIComponent(
                          `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "79184263387"}?text=${buildQrSummaryText()}`
                        )}`}
                        alt={getQrCodeAlt(siteLang)}
                        width={96}
                        height={96}
                        className="w-24 h-24 rounded-lg"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="w-7 h-7 rounded-full bg-[#25D366] border-2 border-white shadow-sm flex items-center justify-center">
                          <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.49 0-2.95-.4-4.22-1.16l-.3-.18-3.13.82.84-3.05-.2-.31a8.17 8.17 0 0 1-1.26-4.36c0-4.52 3.68-8.2 8.2-8.2 2.19 0 4.25.85 5.8 2.4 1.55 1.55 2.4 3.61 2.4 5.8 0 4.52-3.68 8.2-8.2 8.24zm4.49-6.15c-.25-.12-1.46-.72-1.68-.81-.23-.08-.39-.12-.56.12-.17.25-.65.81-.8 1-.15.19-.3.21-.55.08-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.68.46-.05 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-[#0F172A]">
                        {siteLang === "ru"
                          ? "Отправить в WhatsApp с телефона"
                          : "Send to WhatsApp from your phone"}
                      </div>
                      <p className="text-xs leading-snug text-[#334155]">
                        {siteLang === "ru"
                          ? "Отсканируйте QR-код камерой — сразу откроется чат в WhatsApp с готовым текстом вашей заявки."
                          : "Scan the QR code with your camera to open WhatsApp with your inquiry pre-filled."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Telegram Secondary */}
                <a
                  href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "NZT48_LA"}?text=${buildSummaryText()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("quiz_messenger_click", { channel: "telegram" })}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#229ED9] hover:bg-[#1e8ec3] text-white font-semibold text-xs shadow-sm flex items-center justify-center gap-2.5 transition-all transform hover:scale-[1.01] active:scale-95 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-white -ml-0.5" viewBox="0 0 24 24">
                    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701v.001l-.316 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.432z" />
                  </svg>
                  <span>{tq.telegramBtn}</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-[#64748B] hover:text-[#0F172A] underline font-medium cursor-pointer"
                >
                  {tq.returnBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
