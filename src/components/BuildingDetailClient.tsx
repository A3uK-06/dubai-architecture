"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getBuildingImageAlt } from "@/lib/imageAlt";
import { Building, BUILDINGS } from "@/data/buildings";
import { getDeveloperForBuilding } from "@/data/developers";
import { getLocalizedBuildingAuditReview, AUDIT_UI_LABELS } from "@/data/localizedAuditReview";
import { useLang } from "@/context/LangContext";
import LinkedText from "@/components/LinkedText";
import { LanguageCode, localeHref } from "@/i18n/languages";
import { getLocalizedBuilding } from "@/data/localizedContent";
import SchemaOrg from "@/components/SchemaOrg";
import RoiCalculator from "@/components/RoiCalculator";
import LeadModal from "@/components/LeadModal";
import FloorPlansExplorer from "@/components/FloorPlansExplorer";
import DldTransactionLedger from "@/components/DldTransactionLedger";
import DossierViewerModal from "@/components/DossierViewerModal";
import ImageLightboxModal from "@/components/ImageLightboxModal";
import AiQuickFactsAndCitations from "@/components/AiQuickFactsAndCitations";
import InvestorRealityAudit from "@/components/InvestorRealityAudit";
import ExplosiveInvestorAudit from "@/components/ExplosiveInvestorAudit";
import PropertyQuizModal from "@/components/PropertyQuizModal";
import { trackEvent } from "@/lib/analytics";
import { useCurrency, CURRENCY_CODES } from "@/context/CurrencyContext";

interface BuildingDetailClientProps {
  initialBuilding: Building;
}

export default function BuildingDetailClient({
  initialBuilding,
}: BuildingDetailClientProps) {
  const { t, lang } = useLang();

  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [modalAction, setModalAction] = useState({ title: "", subtitle: "" });

  const building = useMemo(() => {
    return getLocalizedBuilding(initialBuilding, lang);
  }, [initialBuilding, lang]);

  const audit = useMemo(() => {
    return getLocalizedBuildingAuditReview(building, lang);
  }, [building, lang]);

  const tAudit = useMemo(() => {
    return AUDIT_UI_LABELS[lang] || AUDIT_UI_LABELS.en;
  }, [lang]);

  const relatedBuildings = useMemo(() => {
    return BUILDINGS.filter(
      (b) => b.districtSlug === building.districtSlug && b.id !== building.id
    )
      .slice(0, 3)
      .map((b) => getLocalizedBuilding(b, lang));
  }, [building, lang]);

  const bd = t.buildingDetail;

  const navLabels = useMemo(() => {
    const map: Record<LanguageCode, {
      overview: string;
      audit: string;
      alternatives: string;
      plans: string;
      dld: string;
      roi: string;
      compareTitle: string;
      compareSubtitle: string;
      colBuilding: string;
      colPrice: string;
      colYield: string;
      colService: string;
      colYear: string;
      colHeight: string;
      currentBadge: string;
      auditBridgeText: string;
      auditBridgeCta: string;
      compareBridgeText: string;
      compareBridgeCta: string;
      roiBridgeText: string;
      roiBridgeCta: string;
    }> = {
      en: {
        overview: "Overview", audit: "Audit", alternatives: "Alternatives", plans: "Plans", dld: "DLD", roi: "ROI",
        compareTitle: "Compare with 3 alternatives in", compareSubtitle: "Side-by-side reference data from the same district — no form required.",
        colBuilding: "Building", colPrice: "Starting Price", colYield: "Est. Yield", colService: "Service Charge", colYear: "Year", colHeight: "Height", currentBadge: "Current",
        auditBridgeText: "Want to see how this compares to neighboring towers?", auditBridgeCta: "Compare 3 alternatives ↓",
        compareBridgeText: "Need a curated shortlist tailored to your budget and goal?", compareBridgeCta: "Open 1-min selection quiz →",
        roiBridgeText: "Want a custom calculation and options matching this budget?", roiBridgeCta: "Get tailored shortlist →",
      },
      ru: {
        overview: "Обзор", audit: "Аудит", alternatives: "Альтернативы", plans: "Планировки", dld: "DLD", roi: "ROI",
        compareTitle: "Сравнение с 3 альтернативами в", compareSubtitle: "Справочные данные по соседним зданиям района — без заявок и регистрации.",
        colBuilding: "Здание", colPrice: "Цена от", colYield: "Доходность", colService: "Service Charge", colYear: "Год", colHeight: "Высота", currentBadge: "Текущий",
        auditBridgeText: "Хотите увидеть, как этот объект смотрится на фоне соседей?", auditBridgeCta: "Сравнить 3 альтернативы ↓",
        compareBridgeText: "Нужна подборка под ваш бюджет и цель (доход / жизнь / виза)?", compareBridgeCta: "Заполнить короткую анкету →",
        roiBridgeText: "Нужен персональный расчёт и варианты под этот бюджет?", roiBridgeCta: "Перейти к подбору →",
      },
      ar: {
        overview: "نظرة عامة", audit: "التدقيق", alternatives: "البدائل", plans: "المخططات", dld: "DLD", roi: "العائد",
        compareTitle: "مقارنة مع 3 بدائل في", compareSubtitle: "بيانات مرجعية جنباً إلى جنب من نفس المنطقة — بدون نموذج.",
        colBuilding: "المبنى", colPrice: "السعر من", colYield: "العائد", colService: "رسوم الخدمة", colYear: "السنة", colHeight: "الارتفاع", currentBadge: "الحالي",
        auditBridgeText: "هل تريد معرفة كيف يقارن بالأبراج المجاورة؟", auditBridgeCta: "قارن 3 بدائل ↓",
        compareBridgeText: "هل تحتاج إلى قائمة مخصصة لميزانيتك وهدفك؟", compareBridgeCta: "افتح استبيان الاختيار →",
        roiBridgeText: "هل تريد حساباً مخصصاً وخيارات تناسب هذه الميزانية؟", roiBridgeCta: "احصل على ترشيحات مخصصة →",
      },
      zh: {
        overview: "概览", audit: "审计", alternatives: "替代方案", plans: "户型", dld: "DLD", roi: "回报率",
        compareTitle: "与同区域3个替代项目对比：", compareSubtitle: "同区参考数据对比——无需填写表单。",
        colBuilding: "建筑", colPrice: "起价", colYield: "预估收益", colService: "物业费", colYear: "年份", colHeight: "高度", currentBadge: "当前",
        auditBridgeText: "想了解它与周边建筑的对比吗？", auditBridgeCta: "对比3个替代方案 ↓",
        compareBridgeText: "需要根据您的预算和目标定制清单吗？", compareBridgeCta: "打开1分钟筛选问卷 →",
        roiBridgeText: "需要针对该预算的定制测算和房源吗？", roiBridgeCta: "获取定制推荐 →",
      },
      de: {
        overview: "Überblick", audit: "Audit", alternatives: "Alternativen", plans: "Grundrisse", dld: "DLD", roi: "ROI",
        compareTitle: "Vergleich mit 3 Alternativen in", compareSubtitle: "Referenzdaten aus demselben Bezirk — ohne Formular.",
        colBuilding: "Gebäude", colPrice: "Ab Preis", colYield: "Rendite", colService: "Nebenkosten", colYear: "Jahr", colHeight: "Höhe", currentBadge: "Aktuell",
        auditBridgeText: "Möchten Sie sehen, wie dieses Objekt im Vergleich zu Nachbarn abschneidet?", auditBridgeCta: "3 Alternativen vergleichen ↓",
        compareBridgeText: "Benötigen Sie eine Auswahl passend zu Budget und Ziel?", compareBridgeCta: "Kurz-Fragebogen öffnen →",
        roiBridgeText: "Möchten Sie eine individuelle Berechnung für dieses Budget?", roiBridgeCta: "Passende Auswahl anfordern →",
      },
      fr: {
        overview: "Aperçu", audit: "Audit", alternatives: "Alternatives", plans: "Plans", dld: "DLD", roi: "ROI",
        compareTitle: "Comparer avec 3 alternatives à", compareSubtitle: "Données de référence du même quartier — sans formulaire.",
        colBuilding: "Immeuble", colPrice: "Prix dès", colYield: "Rendement", colService: "Charges", colYear: "Année", colHeight: "Hauteur", currentBadge: "Actuel",
        auditBridgeText: "Voulez-vous voir comment il se compare aux tours voisines ?", auditBridgeCta: "Comparer 3 alternatives ↓",
        compareBridgeText: "Besoin d'une sélection adaptée à votre budget et objectif ?", compareBridgeCta: "Ouvrir le questionnaire (1 min) →",
        roiBridgeText: "Souhaitez-vous un calcul personnalisé pour ce budget ?", roiBridgeCta: "Obtenir une sélection →",
      },
      it: {
        overview: "Panoramica", audit: "Audit", alternatives: "Alternative", plans: "Planimetrie", dld: "DLD", roi: "ROI",
        compareTitle: "Confronto con 3 alternative a", compareSubtitle: "Dati di riferimento dello stesso quartiere — senza modulo.",
        colBuilding: "Edificio", colPrice: "Prezzo da", colYield: "Rendimento", colService: "Spese", colYear: "Anno", colHeight: "Altezza", currentBadge: "Attuale",
        auditBridgeText: "Vuoi vedere come si confronta con gli edifici vicini?", auditBridgeCta: "Confronta 3 alternative ↓",
        compareBridgeText: "Cerchi una selezione su misura per budget e obiettivo?", compareBridgeCta: "Apri il questionario (1 min) →",
        roiBridgeText: "Vuoi un calcolo personalizzato per questo budget?", roiBridgeCta: "Richiedi una selezione →",
      },
      tr: {
        overview: "Genel Bakış", audit: "Denetim", alternatives: "Alternatifler", plans: "Planlar", dld: "DLD", roi: "ROI",
        compareTitle: "Aynı bölgedeki 3 alternatifle karşılaştır:", compareSubtitle: "Aynı bölgeden referans veriler — form gerekmez.",
        colBuilding: "Bina", colPrice: "Başlangıç", colYield: "Getiri", colService: "Aidat", colYear: "Yıl", colHeight: "Yükseklik", currentBadge: "Mevcut",
        auditBridgeText: "Komşu kulelerle nasıl karşılaştırıldığını görmek ister misiniz?", auditBridgeCta: "3 alternatifi karşılaştır ↓",
        compareBridgeText: "Bütçenize ve hedefinize uygun özel liste ister misiniz?", compareBridgeCta: "1 dk anketi aç →",
        roiBridgeText: "Bu bütçe için özel hesaplama ve seçenekler ister misiniz?", roiBridgeCta: "Özel liste al →",
      },
      hi: {
        overview: "अवलोकन", audit: "ऑडिट", alternatives: "विकल्प", plans: "प्लान", dld: "DLD", roi: "ROI",
        compareTitle: "उसी क्षेत्र के 3 विकल्पों से तुलना:", compareSubtitle: "उसी जिले का संदर्भ डेटा — बिना किसी फॉर्म के।",
        colBuilding: "इमारत", colPrice: "शुरुआती मूल्य", colYield: "रिटर्न", colService: "सर्विस चार्ज", colYear: "वर्ष", colHeight: "ऊंचाई", currentBadge: "वर्तमान",
        auditBridgeText: "देखना चाहते हैं कि यह पास के टावरों से कैसा है?", auditBridgeCta: "3 विकल्पों की तुलना करें ↓",
        compareBridgeText: "क्या आपको अपने बजट और लक्ष्य के लिए सूची चाहिए?", compareBridgeCta: "1-मिनट क्विज़ खोलें →",
        roiBridgeText: "क्या इस बजट के लिए कस्टम गणना और विकल्प चाहिए?", roiBridgeCta: "व्यक्तिगत सूची प्राप्त करें →",
      },
      ur: {
        overview: "جائزہ", audit: "آڈٹ", alternatives: "متبادل", plans: "نقشے", dld: "DLD", roi: "ROI",
        compareTitle: "اسی علاقے کے 3 متبادل سے موازنہ:", compareSubtitle: "اسی ضلع کا حوالہ ڈیٹا — کسی فارم کی ضرورت نہیں۔",
        colBuilding: "عمارت", colPrice: "شروعاتی قیمت", colYield: "منافع", colService: "سروس چارج", colYear: "سال", colHeight: "اونچائی", currentBadge: "موجودہ",
        auditBridgeText: "دیکھنا چاہتے ہیں کہ یہ قریبی ٹاورز سے کیسا ہے؟", auditBridgeCta: "3 متبادل کا موازنہ کریں ↓",
        compareBridgeText: "کیا آپ کو اپنے بجٹ اور مقصد کے لیے فہرست چاہیے؟", compareBridgeCta: "1 منٹ کوئز کھولیں →",
        roiBridgeText: "کیا اس بجٹ کے لیے ذاتی حساب اور اختیارات چاہیے؟", roiBridgeCta: "ذاتی فہرست حاصل کریں →",
      },
    };
    return map[lang] || map.en;
  }, [lang]);

  const initialPrice = useMemo(() => {
    if (!building.startingPriceAed) return 2000000;
    const digits = parseInt(building.startingPriceAed.replace(/[^\d]/g, ""), 10);
    return digits > 0 ? digits : 2000000;
  }, [building.startingPriceAed]);

  const initialYield = useMemo(() => {
    if (!building.investmentYield) return 8.0;
    const match = building.investmentYield.match(/(\d+(\.\d+)?)/);
    return match ? parseFloat(match[1]) : 8.0;
  }, [building.investmentYield]);

  const { currency, setCurrency, currencyInfo, formatAed } = useCurrency();

  const formattedPrice = useMemo(() => {
    if (!initialPrice) return building.startingPriceAed;
    return formatAed(initialPrice);
  }, [initialPrice, formatAed, building.startingPriceAed]);

  const estAnnualNetReturn = useMemo(() => {
    if (!initialPrice || !initialYield) return null;
    const annualAed = Math.round(initialPrice * (initialYield / 100));
    return {
      aed: annualAed,
      formatted: formatAed(annualAed),
    };
  }, [initialPrice, initialYield, formatAed]);

  const formattedServiceCharge = useMemo(() => {
    if (!building.operatingSpecs?.annualServiceChargeAedSqFt) return null;
    const rateAed = building.operatingSpecs.annualServiceChargeAedSqFt;
    if (currency === "AED") {
      return `${rateAed} ${tAudit.serviceChargeUnit || "AED / sq.ft"}`;
    }
    const convertedRate = (rateAed * currencyInfo.rateFromAed).toFixed(1);
    return `~${convertedRate} ${currencyInfo.code} / sq.ft`;
  }, [building.operatingSpecs, currency, currencyInfo, tAudit.serviceChargeUnit]);

  const uiExtras = useMemo(() => {
    const map: Record<LanguageCode, { yr: string; yrNet: string; expandPhoto: string; heightLabel: string; floorsLabel: string; yearLabel: string }> = {
      en: { yr: "yr", yrNet: "yr (Net)", expandPhoto: "Expand Photo", heightLabel: "Height", floorsLabel: "Floors", yearLabel: "Year" },
      ru: { yr: "год", yrNet: "год (Net)", expandPhoto: "Увеличить", heightLabel: "Высота", floorsLabel: "Этажей", yearLabel: "Год" },
      ar: { yr: "سنة", yrNet: "سنة (صافي)", expandPhoto: "تكبير الصورة", heightLabel: "الارتفاع", floorsLabel: "طوابق", yearLabel: "السنة" },
      zh: { yr: "年", yrNet: "年 (净)", expandPhoto: "放大查看", heightLabel: "高度", floorsLabel: "层数", yearLabel: "年份" },
      de: { yr: "Jahr", yrNet: "Jahr (Netto)", expandPhoto: "Foto vergrößern", heightLabel: "Höhe", floorsLabel: "Etagen", yearLabel: "Jahr" },
      fr: { yr: "an", yrNet: "an (Net)", expandPhoto: "Agrandir", heightLabel: "Hauteur", floorsLabel: "Étages", yearLabel: "Année" },
      it: { yr: "anno", yrNet: "anno (Netto)", expandPhoto: "Ingrandisci", heightLabel: "Altezza", floorsLabel: "Piani", yearLabel: "Anno" },
      tr: { yr: "yıl", yrNet: "yıl (Net)", expandPhoto: "Fotoğrafı Büyüt", heightLabel: "Yükseklik", floorsLabel: "Kat", yearLabel: "Yıl" },
      hi: { yr: "वर्ष", yrNet: "वर्ष (शुद्ध)", expandPhoto: "फ़ोटो बड़ा करें", heightLabel: "ऊंचाई", floorsLabel: "मंजिलें", yearLabel: "वर्ष" },
      ur: { yr: "سال", yrNet: "سال (خالص)", expandPhoto: "تصویر بڑی کریں", heightLabel: "اونچائی", floorsLabel: "منزلیں", yearLabel: "سال" },
    };
    return map[lang] || map.en;
  }, [lang]);

  const whatsappMessage = useMemo(() => {
    const messages: Record<LanguageCode, string> = {
      en: `Hello, I am inquiring through Dubai-Architecture.info regarding available luxury units in ${building.name}.`,
      ru: `Здравствуйте! Я обращаюсь через Dubai-Architecture.info по поводу доступных резиденций в ${building.name}.`,
      ar: `مرحباً، أود الاستفسار عبر Dubai-Architecture.info بخصوص الوحدات المتاحة في ${building.name}.`,
      zh: `您好，我通过 Dubai-Architecture.info 咨询关于 ${building.name} 的在售房源。`,
      de: `Guten Tag, ich interessiere mich über Dubai-Architecture.info für verfügbare Einheiten im ${building.name}.`,
      fr: `Bonjour, je vous contacte via Dubai-Architecture.info au sujet des biens disponibles à ${building.name}.`,
      it: `Buongiorno, vorrei informazioni tramite Dubai-Architecture.info sulle unità disponibili presso ${building.name}.`,
      tr: `Merhaba, Dubai-Architecture.info üzerinden ${building.name} projesindeki uygun daireler hakkında bilgi almak istiyorum.`,
      hi: `नमस्ते, मैं ${building.name} में उपलब्ध इकाइयों के संबंध में Dubai-Architecture.info के माध्यम से पूछताछ कर रहा हूं।`,
      ur: `ہیلو، میں Dubai-Architecture.info کے توسط سے ${building.name} میں دستیاب رہائشی یونٹس کے بارے میں معلومات حاصل کرنا چاہتا ہوں۔`
    };
    return encodeURIComponent(messages[lang] || messages.en);
  }, [building.name, lang]);

  return (
    <article className="min-h-screen bg-transparent text-[#0F172A] pb-24 transition-colors">
      <SchemaOrg type="building" building={building} />

      {/* Hero Header */}
      <div className="relative border-b border-[#E2E8F0] bg-[#F1F5F9]/60 pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#78716C] mb-6 font-semibold">
            <Link href={lang === "en" ? "/" : `/${lang}/`} className="hover:text-[#8C6A48] transition-colors">
              {bd.breadcrumbHome}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <Link href={lang === "en" ? "/buildings/" : `/${lang}/buildings/`} className="hover:text-[#8C6A48] transition-colors">
              {bd.breadcrumbCatalog}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <Link
              href={lang === "en" ? `/districts/${building.districtSlug}/` : `/${lang}/districts/${building.districtSlug}/`}
              className="hover:text-[#8C6A48] transition-colors"
            >
              {building.district}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <span className="text-[#1C1917] font-bold">{building.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-[#8C6A48] text-white shadow-soft-tint">
                  {building.heightMeters} m ({building.heightFeet} ft)
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#57534E] border border-[#DDD7CA]">
                  {building.floors} {bd.storeys}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#57534E] border border-[#DDD7CA]">
                  {bd.built} {building.yearBuilt}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#57534E] border border-[#DDD7CA]">
                  {building.type}
                </span>
                {building.legacyId && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#EFECE4] border border-[#DDD7CA] text-[#8C6A48] font-bold">
                    {bd.archiveId}: {building.legacyId}
                  </span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1C1917] tracking-tight leading-tight">
                {building.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-[#57534E] pt-1">
                <div>
                  <span className="text-[#78716C]">{bd.architectLabel}: </span>
                  <span className="text-[#1C1917] font-bold">{building.architect}</span> ({building.architectFirm})
                </div>
                <div className="text-[#DDD7CA]">•</div>
                <div>
                  <span className="text-[#78716C]">{bd.developerLabel}: </span>
                  {(() => {
                    const dev = getDeveloperForBuilding(building.developer);
                    return dev ? (
                      <Link
                        href={localeHref(`/developers/${dev.slug}/`, lang)}
                        className="text-[#8C6A48] hover:text-[#6D5135] underline font-bold"
                      >
                        {building.developer} ↗
                      </Link>
                    ) : (
                      <span className="text-[#1C1917] font-bold">{building.developer}</span>
                    );
                  })()}
                </div>
                <div className="text-[#DDD7CA]">•</div>
                <div>
                  <span className="text-[#78716C]">{bd.districtLabel}: </span>
                  <Link href={localeHref(`/districts/${building.districtSlug}/`, lang)} className="text-[#8C6A48] hover:underline font-bold">
                    {building.district}
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick Investment Metric Pill with Currency Switcher */}
            <div className="w-full sm:w-auto p-4 sm:p-5 rounded-2xl bg-white border border-[#E5DFD3] shadow-soft-tint flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 shrink-0">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#78716C] font-bold">
                  {bd.estRentalYield}
                </div>
                <div className="text-2xl font-extrabold text-[#2D6A4F] font-mono mt-0.5">
                  {building.investmentYield}
                </div>
                {estAnnualNetReturn && (
                  <div className="text-[11px] font-mono text-[#2D6A4F]/85 font-semibold mt-0.5">
                    ~{estAnnualNetReturn.formatted} / {uiExtras.yr}
                  </div>
                )}
              </div>
              <div className="border-l border-[#E5DFD3] pl-5 sm:pl-6 space-y-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs uppercase tracking-wider text-[#78716C] font-bold">
                    {bd.unitsFrom}
                  </div>
                  {/* Currency Selector Mini-Pills */}
                  <div className="inline-flex items-center gap-0.5 bg-[#FAF8F5] p-0.5 rounded-lg border border-[#E5DFD3]">
                    {CURRENCY_CODES.map((cCode) => (
                      <button
                        key={cCode}
                        type="button"
                        onClick={() => setCurrency(cCode)}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                          currency === cCode
                            ? "bg-[#0F172A] text-white shadow-2xs scale-105"
                            : "text-[#78716C] hover:text-[#0F172A]"
                        }`}
                        title={cCode}
                      >
                        {cCode}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-xl font-extrabold text-[#8C6A48] font-mono">
                  {formattedPrice}
                </div>
                {currency !== "AED" && building.startingPriceAed && (
                  <div className="text-[11px] font-mono text-[#78716C]">
                    {building.startingPriceAed}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Architectural Photography Showcase (Interactive Lightbox) */}
        <div
          role="button"
          tabIndex={0}
          aria-label={`View full size architectural photo of ${building.name}`}
          onClick={() => {
            setIsLightboxOpen(true);
            trackEvent("building_photo_expand", {
              building: building.slug,
              name: building.name,
            });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsLightboxOpen(true);
            }
          }}
          className="relative w-full h-80 sm:h-96 lg:h-[480px] rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-float-card mb-12 bg-[#0F172A] photo-gold-sheen cursor-pointer group select-none"
        >
          <Image
            src={building.image}
            alt={getBuildingImageAlt(building.name, building.district, lang)}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20 pointer-events-none group-hover:via-black/40 transition-colors" />

          {/* Expand Badge Prompt */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 group-hover:bg-amber-500 text-white group-hover:text-black text-xs font-mono font-bold backdrop-blur-md border border-white/20 group-hover:border-amber-400 transition-all shadow-lg">
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
            <span className="tracking-wider uppercase text-[10px] sm:text-xs">
              {uiExtras.expandPhoto}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 z-10">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-xs uppercase font-mono font-bold tracking-wider bg-black/75 text-amber-300 px-3.5 py-1.5 rounded-full border border-amber-400/40 backdrop-blur-md shadow-md">
                {building.district} • {building.type}
              </span>
              <h2 className="text-photo-title text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading tracking-tight" style={{ color: '#FFFFFF' }}>
                {building.name}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-full text-xs sm:text-sm font-bold font-mono bg-white text-[#059669] shadow-md">
                ROI: {building.investmentYield}
              </span>
              <span className="px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-bold bg-[#0F172A] text-white border border-white/25 shadow-md">
                {formattedPrice}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 print:block">
          {/* Left 2 Columns: Full Engineering Passport & Architectural Analysis */}
          <div className="lg:col-span-2 space-y-16 print:w-full print:space-y-8">
            {/* Compact Section Anchor Bar */}
            <nav
              aria-label="Page sections"
              className="sticky top-20 z-20 -mx-2 px-2 py-2 bg-white/90 backdrop-blur-md border-b border-[#E5DFD3] flex items-center gap-2 overflow-x-auto no-scrollbar print:hidden"
            >
              <a href="#overview" className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
                {navLabels.overview}
              </a>
              <a href="#audit" className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
                {navLabels.audit}
              </a>
              {relatedBuildings.length > 0 && (
                <a href="#alternatives" className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
                  {navLabels.alternatives}
                </a>
              )}
              <a href="#plans" className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
                {navLabels.plans}
              </a>
              <a href="#dld" className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
                {navLabels.dld}
              </a>
              <a href="#roi" className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-[#8C6A48] hover:text-[#6D5135] hover:bg-[#FAF8F5] transition-colors">
                {navLabels.roi}
              </a>
            </nav>

            {/* AI Overview & Quick Facts (GEO & Search Authority) */}
            <AiQuickFactsAndCitations building={building} />

            {/* Architectural Overview */}
            <section id="overview" className="space-y-4 scroll-mt-32">
              <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
                <h2 className="text-2xl font-bold text-[#1C1917] tracking-tight">
                  {bd.historyTitle}
                </h2>
                <span className="text-xs font-mono font-bold text-[#8C6A48] uppercase tracking-wider">
                  {bd.archiveId}: {building.id}
                </span>
              </div>

              {/* Prominent Clickable District Location Bar */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#DDD7CA] flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">📍</span>
                  <span className="text-xs text-[#78716C] font-semibold">{bd.districtLocationLabel}</span>
                  <Link
                    href={localeHref(`/districts/${building.districtSlug}/`, lang)}
                    className="text-sm font-extrabold text-[#8C6A48] hover:text-[#6D5135] underline underline-offset-4 transition-colors"
                  >
                    {building.district} ↗
                  </Link>
                </div>
                <Link
                  href={localeHref(`/districts/${building.districtSlug}/`, lang)}
                  className="px-3.5 py-1.5 rounded-xl bg-white border border-[#DDD7CA] hover:border-[#8C6A48] text-xs font-bold text-[#8C6A48] hover:text-[#6D5135] transition-all shadow-2xs"
                >
                  {bd.exploreDistrictCta}
                </Link>
              </div>

              <p className="text-base text-[#57534E] leading-relaxed max-w-prose">
                <LinkedText text={building.description} lang={lang} excludeSlug={building.slug} />
              </p>
              {building.historicalNote && (
                <div className="p-4 rounded-xl bg-[#EFECE4] border border-[#DDD7CA] text-[#57534E] text-sm leading-relaxed">
                  <strong className="text-[#8C6A48] font-bold">{bd.historyNote}: </strong>
                  {building.historicalNote}
                </div>
              )}
            </section>

            {/* Architectural Highlights */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E5DFD3] pb-3 tracking-tight">
                {bd.highlightsTitle}
              </h2>
              <ul className="space-y-3">
                {building.architecturalHighlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-[#57534E] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#8C6A48]/15 text-[#8C6A48] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* INDEPENDENT TECHNICAL AUDIT & RESIDENT REALITY CHECK */}
            {audit && (
              <section className="rounded-3xl bg-[#0F172A] text-white p-6 sm:p-8 border border-[#334155] shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8C6A48]/30 border border-[#8C6A48]/50 text-[#CBB292] text-xs font-mono font-bold uppercase tracking-wider mb-2">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                      {tAudit.auditBadge}
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-white font-heading">
                      {tAudit.auditTitle}
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-white/50">{bd.archiveId}: {building.legacyId || building.id}</span>
                </div>

                {/* Honest Verdict Card */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#CBB292] flex items-center gap-2">
                    <span>⚖️</span>
                    <span>{tAudit.verdictBadge}</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                    {audit.honestVerdict}
                  </p>
                </div>

                {/* Side-by-side Strengths and Pitfalls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Strengths */}
                  <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wide">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs">✓</span>
                      <span>{tAudit.strengthsTitle}</span>
                    </div>
                    <ul className="space-y-2.5">
                      {audit.strengths.map((item, idx) => (
                        <li key={idx} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2.5 leading-relaxed">
                          <span className="text-emerald-400 font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hidden Pitfalls */}
                  <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-500/20 space-y-3">
                    <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wide">
                      <span className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">⚠</span>
                      <span>{tAudit.pitfallsTitle}</span>
                    </div>
                    <ul className="space-y-2.5">
                      {audit.pitfallsAndWeaknesses.map((item, idx) => (
                        <li key={idx} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2.5 leading-relaxed">
                          <span className="text-rose-400 font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 4 Practical Resident Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs text-slate-300 font-medium">🛗 {tAudit.liftWait}</div>
                    <div className="text-xs font-bold text-white">{audit.elevatorPeakWaitReality}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs text-slate-300 font-medium">🚗 {tAudit.guestParking}</div>
                    <div className="text-xs font-bold text-white">{audit.guestParkingReality}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs text-slate-300 font-medium">🔇 {tAudit.soundproofing}</div>
                    <div className="text-xs font-bold text-white">{audit.soundproofingRating}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs text-slate-300 font-medium">🏖️ {tAudit.airbnbPolicy}</div>
                    <div className="text-xs font-bold text-white">{audit.airbnbHolidayHomesPolicy}</div>
                  </div>
                </div>

                {/* Hidden Operating Costs Warning */}
                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3">
                  <span className="text-lg text-amber-400">💡</span>
                  <div className="text-xs text-amber-200 leading-relaxed">
                    <strong className="font-bold text-amber-300">{tAudit.hiddenCostsNotice}</strong>
                    {audit.hiddenOperatingCosts}
                  </div>
                </div>
              </section>
            )}

            {/* UNBIASED MICRO-CLIMATE, HORIZON & WALKABILITY REALITY AUDIT */}
            <div id="audit" className="scroll-mt-32">
              <InvestorRealityAudit building={building} />
            </div>

            {/* 5 DEEP CRITICAL REALITIES & TWO-TIER BUYER VERDICT */}
            <ExplosiveInvestorAudit building={building} />

            {/* Context bridge after audit -> real 3-alternative comparison */}
            {relatedBuildings.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 px-5 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F5]/80">
                <span className="text-sm text-[#475569] font-medium">
                  {navLabels.auditBridgeText}
                </span>
                <a
                  href="#alternatives"
                  className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6A48] hover:text-[#6D5135] transition-colors"
                >
                  {navLabels.auditBridgeCta}
                </a>
              </div>
            )}

            {/* Instant 3-Alternative Comparison (No Form Required) */}
            {relatedBuildings.length > 0 && (
              <section id="alternatives" className="space-y-4 scroll-mt-32">
                <div className="border-b border-[#E5DFD3] pb-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                    {navLabels.compareTitle} {building.district}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                    {navLabels.compareSubtitle}
                  </p>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-2xl bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] font-mono uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4 font-semibold">{navLabels.colBuilding}</th>
                        <th className="py-3 px-4 font-semibold">{navLabels.colPrice}</th>
                        <th className="py-3 px-4 font-semibold">{navLabels.colYield}</th>
                        <th className="py-3 px-4 font-semibold">{navLabels.colService}</th>
                        <th className="py-3 px-4 font-semibold">{navLabels.colYear}</th>
                        <th className="py-3 px-4 font-semibold">{navLabels.colHeight}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      <tr className="bg-[#FAF8F5]">
                        <td className="py-3 px-4 font-bold text-[#0F172A] whitespace-nowrap">
                          {building.name}{" "}
                          <span className="ml-1.5 inline-block px-1.5 py-0.5 text-[10px] font-mono uppercase rounded bg-[#8C6A48]/15 text-[#8C6A48]">
                            {navLabels.currentBadge}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-[#0F172A] whitespace-nowrap">{formattedPrice || "—"}</td>
                        <td className="py-3 px-4 font-mono text-[#059669] font-semibold whitespace-nowrap">{building.investmentYield || "—"}</td>
                        <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{formattedServiceCharge || (building.operatingSpecs?.annualServiceChargeAedSqFt ? `${building.operatingSpecs.annualServiceChargeAedSqFt} AED / sq.ft` : "—")}</td>
                        <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{building.yearBuilt || "—"}</td>
                        <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{building.heightMeters ? `${building.heightMeters}m` : "—"}</td>
                      </tr>
                      {relatedBuildings.map((alt) => (
                        <tr key={alt.id} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="py-3 px-4 font-semibold text-[#0F172A] whitespace-nowrap">
                            <Link
                              href={localeHref(`/buildings/${alt.id}/`, lang)}
                              className="hover:text-[#8C6A48] underline underline-offset-2 decoration-[#E2E8F0] hover:decoration-[#8C6A48] transition-colors"
                            >
                              {alt.name}
                            </Link>
                          </td>
                          <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{alt.startingPriceAed || "—"}</td>
                          <td className="py-3 px-4 font-mono text-[#059669] font-semibold whitespace-nowrap">{alt.investmentYield || "—"}</td>
                          <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{alt.operatingSpecs?.annualServiceChargeAedSqFt ? `${alt.operatingSpecs.annualServiceChargeAedSqFt} AED / sq.ft` : "—"}</td>
                          <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{alt.yearBuilt || "—"}</td>
                          <td className="py-3 px-4 font-mono text-[#475569] whitespace-nowrap">{alt.heightMeters ? `${alt.heightMeters}m` : "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Honest bridge to lead quiz after delivering free comparison value */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <span className="text-xs sm:text-sm text-[#64748B]">
                    {navLabels.compareBridgeText}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("open_quiz_from_compare", { building: building.id, building_name: building.name });
                      setIsQuizOpen(true);
                    }}
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#8C6A48] hover:text-[#6D5135] transition-colors cursor-pointer"
                  >
                    {navLabels.compareBridgeCta}
                  </button>
                </div>
              </section>
            )}

            {/* INTERACTIVE ARCHITECTURAL FLOOR PLANS EXPLORER */}
            <div id="plans" className="scroll-mt-32">
              <FloorPlansExplorer
                building={building}
                onOpenConsultation={(planName) => {
                  setModalAction({
                    title: `${tAudit.requestAuditBtn}: ${planName}`,
                    subtitle: tAudit.prePurchaseAuditSubtitle,
                  });
                  setIsLeadModalOpen(true);
                }}
              />
            </div>

            {/* OFFICIAL DUBAI LAND DEPARTMENT (DLD) TRANSACTION LEDGER */}
            <div id="dld" className="scroll-mt-32">
              <DldTransactionLedger building={building} />
            </div>

            {/* Object-Specific Pre-filled ROI Calculator */}
            <div id="roi" className="scroll-mt-32 space-y-4">
              <RoiCalculator
                isEmbedded
                buildingName={building.name}
                initialPriceAed={initialPrice}
                initialYieldPercent={initialYield}
              />
              {/* Honest bridge after ROI Calculator */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 px-5 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F5]">
                <span className="text-sm text-[#475569] font-medium">
                  {navLabels.roiBridgeText}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("open_quiz_from_roi", { building: building.id, building_name: building.name });
                    setIsQuizOpen(true);
                  }}
                  className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#8C6A48] hover:bg-[#6D5135] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer"
                >
                  {navLabels.roiBridgeCta}
                </button>
              </div>
            </div>

            {/* Dedicated District Deep-Dive Navigation Banner */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-[#FAF8F5] via-[#EFECE4] to-[#FAF8F5] border-2 border-[#DDD7CA] shadow-soft-tint flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8C6A48]/15 text-[#8C6A48] text-xs font-mono font-bold uppercase tracking-wider">
                  <span>🏙️</span>
                  <span>{bd.districtBannerBadge}</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#1C1917] tracking-tight">
                  {bd.districtBannerTitle} {building.district}
                </h3>
                <p className="text-xs text-[#57534E] max-w-xl leading-relaxed">
                  {bd.districtBannerDesc} {building.district}.
                </p>
              </div>
              <Link
                href={localeHref(`/districts/${building.districtSlug}/`, lang)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#8C6A48] hover:bg-[#6D5135] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 group"
              >
                <span>{bd.districtBannerButton}</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>

            {/* HARD TTX: Full Structural & Geotechnical Passport */}
            {building.foundation && (
              <section className="space-y-6 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#8C6A48] pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                      {t.ttxLabels.specMatrix}
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#1C1917] tracking-tight">
                      {t.ttxLabels.title}
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#EFECE4] text-[#8C6A48] border border-[#DDD7CA]">
                    {t.ttxLabels.verifiedBadge}
                  </span>
                </div>

                {/* 0. Engineering Teams & General Contractor */}
                {(building.mainContractor || building.structuralEngineer) && (
                  <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-soft-tint space-y-4">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#8C6A48] border-b border-[#EFECE4] pb-2 uppercase tracking-wide">
                      <span>👷</span>
                      <span>{t.ttxLabels.engineeringTeam}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      {building.mainContractor && (
                        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                          <div className="text-[#78716C] font-medium">{t.ttxLabels.contractorLabel}</div>
                          <div className="text-sm font-bold text-[#1C1917] mt-1">{building.mainContractor}</div>
                        </div>
                      )}
                      {building.structuralEngineer && (
                        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                          <div className="text-[#78716C] font-medium">{t.ttxLabels.structuralEngineerLabel}</div>
                          <div className="text-sm font-bold text-[#1C1917] mt-1">{building.structuralEngineer}</div>
                        </div>
                      )}
                      {building.mepEngineer && (
                        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                          <div className="text-[#78716C] font-medium">{t.ttxLabels.mepEngineerLabel}</div>
                          <div className="text-xs font-semibold text-[#1C1917] mt-1">{building.mepEngineer}</div>
                        </div>
                      )}
                      {building.urbanIntegration && (
                        <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                          <div className="text-[#78716C] font-medium">{t.ttxLabels.transitIntegration}</div>
                          <div className="text-xs font-semibold text-[#8C6A48] mt-1">{building.urbanIntegration}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 1. Geotechnical & Foundation */}
                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-soft-tint space-y-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#8C6A48] border-b border-[#EFECE4] pb-2 uppercase tracking-wide">
                    <span>🏗️</span>
                    <span>{t.ttxLabels.geotechnical}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.pilesCount}</div>
                      <div className="text-base font-bold text-[#1C1917] font-mono mt-1">{building.foundation.pilesCount} {t.ttxLabels.units}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.pileDepth}</div>
                      <div className="text-base font-bold text-[#1C1917] font-mono mt-1">{building.foundation.pileDepthMeters} {t.ttxLabels.meters}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.pileDiameter}</div>
                      <div className="text-base font-bold text-[#1C1917] font-mono mt-1">{building.foundation.pileDiameterMeters}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] sm:col-span-2 md:col-span-1">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.raftThickness}</div>
                      <div className="text-base font-bold text-[#1C1917] font-mono mt-1">{building.foundation.raftThicknessMeters}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] sm:col-span-2">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.bedrock}</div>
                      <div className="text-xs font-semibold text-[#1C1917] mt-1">{building.foundation.bedrockType}</div>
                    </div>
                  </div>
                </div>

                {/* 2. Wind Engineering & Structural Frame */}
                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-soft-tint space-y-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#8C6A48] border-b border-[#EFECE4] pb-2 uppercase tracking-wide">
                    <span>💨</span>
                    <span>{t.ttxLabels.windStructural}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.lateralSystem}</div>
                      <div className="text-xs font-semibold text-[#1C1917] mt-1 leading-relaxed">{building.windStructural.lateralSystem}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.vortexDamping}</div>
                      <div className="text-xs font-semibold text-[#1C1917] mt-1 leading-relaxed">{building.windStructural.dampingMechanism}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.maxApexSway}</div>
                      <div className="text-sm font-bold text-[#8C6A48] font-mono mt-1">{building.windStructural.maxApexSwayMeters}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.concreteStrength}</div>
                      <div className="text-sm font-bold text-[#1C1917] font-mono mt-1">{building.windStructural.concreteStrengthGrade}</div>
                    </div>
                  </div>
                </div>

                {/* 3. Facade & Glazing Technologies */}
                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-soft-tint space-y-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#8C6A48] border-b border-[#EFECE4] pb-2 uppercase tracking-wide">
                    <span>☀️</span>
                    <span>{t.ttxLabels.facadeGlazing}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] sm:col-span-3">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.glazingSpec}</div>
                      <div className="text-xs font-semibold text-[#1C1917] mt-1 leading-relaxed">{building.facade.glazingType}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.shgc}</div>
                      <div className="text-sm font-bold text-[#1C1917] font-mono mt-1">{building.facade.shgcSolarCoefficient}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.uValue}</div>
                      <div className="text-sm font-bold text-[#1C1917] font-mono mt-1">{building.facade.uValueWPerM2K}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.cleaningCycle}</div>
                      <div className="text-sm font-bold text-[#1C1917] font-mono mt-1">{building.facade.cleaningCycleDays}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] sm:col-span-3">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.bmu}</div>
                      <div className="text-xs text-[#57534E] mt-1">{building.facade.bmuCleaningSystem}</div>
                    </div>
                  </div>
                </div>

                {/* 4. Vertical Transport (Elevators) */}
                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-soft-tint space-y-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#8C6A48] border-b border-[#EFECE4] pb-2 uppercase tracking-wide">
                    <span>🛗</span>
                    <span>{t.ttxLabels.verticalTransport}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.elevatorMfg}</div>
                      <div className="text-base font-bold text-[#1C1917] mt-1">{building.verticalTransport.elevatorManufacturer}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.elevatorsTotal}</div>
                      <div className="text-base font-bold text-[#1C1917] font-mono mt-1">{building.verticalTransport.totalElevators} {t.ttxLabels.units}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.maxSpeed}</div>
                      <div className="text-base font-bold text-[#8C6A48] font-mono mt-1">{building.verticalTransport.maxSpeedMs} {t.ttxLabels.speedUnit}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.peakWait}</div>
                      <div className="text-base font-bold text-[#1C1917] font-mono mt-1">{building.verticalTransport.peakWaitingSeconds}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] col-span-2 sm:col-span-4">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.zoningStrategy}</div>
                      <div className="text-xs text-[#57534E] mt-1">{building.verticalTransport.zoningStrategy}</div>
                    </div>
                  </div>
                </div>

                {/* 5. Resident Reality & Operating Economics */}
                <div className="rounded-2xl border-2 border-[#8C6A48]/30 bg-white p-6 shadow-medium-tint space-y-4">
                  <div className="flex items-center justify-between border-b border-[#EFECE4] pb-2">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#1C1917] uppercase tracking-wide">
                      <span>📊</span>
                      <span>{t.ttxLabels.operatingClimate}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#8C6A48]">DLD OFFICIAL INDEX</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-[#EFECE4]/60 border border-[#DDD7CA]">
                      <div className="text-[#78716C] font-medium uppercase">{t.ttxLabels.serviceCharge}</div>
                      <div className="text-xl font-extrabold text-[#1C1917] font-mono mt-1">
                        {building.operatingSpecs.annualServiceChargeAedSqFt} <span className="text-xs font-normal">{tAudit.serviceChargeUnit}</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-1">{t.ttxLabels.reraNotice}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#EFECE4]/60 border border-[#DDD7CA]">
                      <div className="text-[#78716C] font-medium uppercase">{t.ttxLabels.coolingProvider}</div>
                      <div className="text-base font-bold text-[#1C1917] mt-1">{building.operatingSpecs.coolingProvider}</div>
                      <span className={`inline-block mt-1 px-2.5 py-0.5 rounded text-xs font-bold ${
                        building.operatingSpecs.chillerBilling.includes('Free') ||
                        building.operatingSpecs.chillerBilling.includes('Включено') ||
                        building.operatingSpecs.chillerBilling.includes('مشمول') ||
                        building.operatingSpecs.chillerBilling.includes('مستثنیٰ') ||
                        building.operatingSpecs.chillerBilling.includes('Incluso') ||
                        building.operatingSpecs.chillerBilling.includes('dahili') ||
                        building.operatingSpecs.chillerBilling.includes('包含') ||
                        building.operatingSpecs.chillerBilling.includes('फ्री') ||
                        building.operatingSpecs.chillerBilling.includes('enthalten')
                          ? 'bg-[#2D6A4F]/10 text-[#2D6A4F]' 
                          : 'bg-[#9E4732]/10 text-[#9E4732]'
                      }`}>
                        {building.operatingSpecs.chillerBilling}
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#EFECE4]/60 border border-[#DDD7CA]">
                      <div className="text-[#78716C] font-medium uppercase">{t.ttxLabels.acoustic}</div>
                      <div className="text-xl font-extrabold text-[#1C1917] font-mono mt-1">{building.operatingSpecs.acousticRatingDb}</div>
                      <p className="text-xs text-[#64748B] mt-1">{t.ttxLabels.acousticDesc}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.ceilingHeight}</div>
                      <div className="text-sm font-bold text-[#1C1917] font-mono mt-1">{building.operatingSpecs.clearCeilingHeightMeters} {t.ttxLabels.meters}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.columnImpact}</div>
                      <div className="text-xs font-bold text-[#1C1917] mt-1">{building.layoutEfficiency.columnImpact}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] break-words min-w-0">
                      <div className="text-[#78716C] font-medium">{t.ttxLabels.netGross}</div>
                      <div className="text-sm font-bold text-[#2D6A4F] font-mono mt-1">{building.layoutEfficiency.netToGrossRatio}</div>
                    </div>
                  </div>
                </div>

              </section>
            )}

          </div>

          {/* Right Column: Lead Capture & Investment Widget */}
          <div className="space-y-6 print:hidden">
            <div id="inquire" className="sticky top-24 p-6 rounded-3xl border border-[#E5DFD3] bg-white shadow-medium-tint space-y-6">
              <div className="space-y-1.5">
                <div className="inline-block px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#8C6A48] text-white">
                  {bd.verifiedAllocation}
                </div>
                <h3 className="text-xl font-bold text-[#1C1917]">
                  {bd.investIn} {building.name}
                </h3>
                <p className="text-xs text-[#57534E] leading-relaxed">
                  {bd.investSubtitle}
                </p>
              </div>

              {/* Multicurrency Control Bar */}
              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#EFECE4] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#78716C] uppercase tracking-wider px-0.5">
                  <span className="flex items-center gap-1.5">
                    <span>💱</span>
                    <span>{t.calculator?.selectCurrency || "Currency:"}</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#8C6A48]">
                    1 AED = {currencyInfo.rateFromAed} {currencyInfo.code}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1">
                  {CURRENCY_CODES.map((cCode) => {
                    const isSelected = currency === cCode;
                    return (
                      <button
                        key={cCode}
                        type="button"
                        onClick={() => setCurrency(cCode)}
                        className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer text-center ${
                          isSelected
                            ? "bg-[#0F172A] text-white shadow-xs scale-[1.02]"
                            : "bg-white text-[#57534E] hover:bg-[#EFECE4] hover:text-[#1C1917] border border-[#DDD7CA]"
                        }`}
                        title={cCode}
                      >
                        {cCode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 py-3 border-y border-[#EFECE4] text-xs">
                {/* 1. Стоимость покупки / Начальная цена */}
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[#78716C] min-w-0 break-words">{bd.entryPriceAed}</span>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-[#1C1917] text-sm">
                      {formattedPrice}
                    </div>
                    {currency !== "AED" && building.startingPriceAed && (
                      <div className="text-[10px] font-mono text-[#78716C]">
                        {building.startingPriceAed}
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Если выбрана не USD и не AED, показываем USD */}
                {currency !== "USD" && building.startingPriceUsd && (
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[#78716C] min-w-0 break-words">{bd.entryPriceUsd}</span>
                    <span className="font-mono font-semibold text-[#57534E] text-right shrink-0">
                      {building.startingPriceUsd}
                    </span>
                  </div>
                )}

                {/* 3. Прогноз чистой доходности */}
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[#78716C] min-w-0 break-words">{bd.projectedYield}</span>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-[#2D6A4F] text-sm">
                      {building.investmentYield}
                    </div>
                    {estAnnualNetReturn && (
                      <div className="text-[10px] font-mono text-[#2D6A4F]/85 font-semibold">
                        ~{estAnnualNetReturn.formatted} / {uiExtras.yrNet}
                      </div>
                    )}
                  </div>
                </div>

                {/* 4. Service Charge */}
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[#78716C] min-w-0 break-words">{t.ttxLabels.serviceCharge}</span>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-[#8C6A48]">
                      {formattedServiceCharge || "—"}
                    </div>
                    {building.operatingSpecs && currency !== "AED" && (
                      <div className="text-[10px] font-mono text-[#78716C]">
                        {building.operatingSpecs.annualServiceChargeAedSqFt} AED / sq.ft
                      </div>
                    )}
                  </div>
                </div>

                {/* 5. Golden Visa */}
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[#78716C] min-w-0 break-words">{bd.goldenVisaEligible}</span>
                  <span className="font-semibold text-[#8C6A48] text-right shrink-0 max-w-[55%] break-words">{bd.goldenVisaEligibleValue}</span>
                </div>
              </div>

              {/* Primary Advisory Action: Pre-Purchase Technical Due Diligence */}
              <button
                type="button"
                onClick={() => {
                  setModalAction({
                    title: tAudit.prePurchaseAuditTitle(building.name),
                    subtitle: tAudit.prePurchaseAuditSubtitle,
                  });
                  setIsLeadModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#8C6A48] hover:bg-[#6D5135] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-[#8C6A48]/20 active:scale-98 transition-all cursor-pointer"
              >
                <span>📋</span>
                <span>{tAudit.requestAuditBtn}</span>
              </button>

              {/* Instant Full-Page PDF Download */}
              <button
                type="button"
                onClick={() => {
                  trackEvent("download_full_page_pdf", { building: building.id, building_name: building.name });
                  if (typeof window !== "undefined") {
                    window.print();
                  }
                }}
                className="w-full block text-center px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] font-semibold text-xs tracking-wide transition-all cursor-pointer"
              >
                📥 {tAudit.downloadDossierBtn}
              </button>

              {/* Secondary Option: Concise Technical Dossier View */}
              <button
                type="button"
                onClick={() => {
                  trackEvent("open_dossier_modal", { building: building.id, building_name: building.name });
                  setIsDossierOpen(true);
                }}
                className="w-full block text-center px-4 py-1 text-[11px] text-[#78716C] hover:text-[#0F172A] font-semibold underline underline-offset-2 transition-colors cursor-pointer"
              >
                📑 {tAudit.openDossierModal}
              </button>

              {/* Direct WhatsApp Concierge */}
              <a
                href={`https://wa.me/79184263387?text=${whatsappMessage}`}
                onClick={() => { trackEvent("consult_architect_click", { building: building.id, building_name: building.name }); }}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2D6A4F] hover:bg-[#1E4D38] text-white font-bold text-xs shadow-soft-tint active:scale-98 transition-all"
              >
                <span>💬</span>
                <span>{tAudit.consultArchitectBtn}</span>
              </a>

              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#DDD7CA] text-xs text-[#78716C] text-center leading-normal">
                <strong className="text-[#8C6A48]">{tAudit.neutralityLabel}</strong> {tAudit.neutralityText}
              </div>
            </div>
          </div>
        </div>

        {/* Related District Towers */}
        {relatedBuildings.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#E5DFD3]">
            <h2 className="text-xl font-bold text-[#1C1917] mb-6 tracking-tight">
              {bd.moreTowersIn} {building.district}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBuildings.map((rel) => (
                <Link
                  key={rel.id}
                  href={localeHref(`/buildings/${rel.slug}/`, lang)}
                  className="rounded-2xl bg-white border border-[#E5DFD3] hover:border-[#8C6A48] transition-all overflow-hidden group flex flex-col justify-between shadow-soft-tint hover:shadow-medium-tint"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#EFECE4] photo-gold-sheen">
                    <Image
                      src={rel.image}
                      alt={getBuildingImageAlt(rel.name, rel.district, lang)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className="text-xs text-white font-mono font-bold px-2.5 py-1 rounded-full bg-black/70 border border-white/20 backdrop-blur-md shadow-sm">
                        {rel.heightMeters}m • {rel.floors} {bd.storeys}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-[#1C1917] group-hover:text-[#8C6A48] transition-colors">
                        {rel.name}
                      </h4>
                      <p className="text-xs text-[#57534E] mt-1 line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>
                    <div className="pt-2 text-xs font-bold text-[#8C6A48] flex items-center justify-between">
                      <span>{t.buildingCard.viewDetails}</span>
                      <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <LeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        title={modalAction.title}
        subtitle={modalAction.subtitle}
        towerName={building.name}
      />
      <DossierViewerModal
        isOpen={isDossierOpen}
        onClose={() => setIsDossierOpen(false)}
        building={building}
      />
      <ImageLightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        src={building.image}
        alt={building.name}
        title={building.name}
        subtitle={`${building.district} • ${building.heightMeters}m (${building.floors} fl) • ${building.developer}`}
        badges={[
          building.type,
          `${uiExtras.heightLabel}: ${building.heightMeters}m`,
          `${building.floors} ${uiExtras.floorsLabel}`,
          `${uiExtras.yearLabel}: ${building.yearBuilt}`,
          `ROI: ${building.investmentYield}`,
        ]}
      />
      <PropertyQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        targetTower={building.name}
      />
    </article>
  );
}
