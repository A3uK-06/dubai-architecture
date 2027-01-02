"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getBuildingImageAlt, getDistrictImageAlt } from "@/lib/imageAlt";
import { District, DISTRICTS } from "@/data/districts";
import { BUILDINGS } from "@/data/buildings";
import { DISTRICT_COMPARISONS, COMPARE_UI_LABELS } from "@/data/comparisons";
import { useLang } from "@/context/LangContext";
import LinkedText from "@/components/LinkedText";
import { localeHref } from "@/i18n/languages";
import { getLocalizedDistrict, getLocalizedBuilding } from "@/data/localizedContent";
import SchemaOrg from "@/components/SchemaOrg";
import InvestmentLivabilityMatrix from "@/components/InvestmentLivabilityMatrix";
import PropertyQuizModal from "@/components/PropertyQuizModal";
import { trackEvent } from "@/lib/analytics";

interface DistrictDetailClientProps {
  initialDistrict: District;
}

export default function DistrictDetailClient({
  initialDistrict,
}: DistrictDetailClientProps) {
  const { t, lang } = useLang();
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const quizBridge = useMemo(() => {
    const map: Record<string, { text: string; cta: string }> = {
      en: { text: "Looking for properties in this district matching your budget and goal?", cta: "Open 1-min selection quiz →" },
      ru: { text: "Ищете объекты в этом районе под ваш бюджет и цель?", cta: "Заполнить анкету подбора →" },
      ar: { text: "تبحث عن عقارات في هذه المنطقة تناسب ميزانيتك وهدفك؟", cta: "افتح استبيان الاختيار →" },
      zh: { text: "正在寻找该区域符合您预算和目标的房产？", cta: "打开1分钟筛选问卷 →" },
      de: { text: "Suchen Sie Immobilien in diesem Bezirk passend zu Budget und Ziel?", cta: "Kurz-Fragebogen öffnen →" },
      fr: { text: "Vous cherchez des biens dans ce quartier adaptés à votre budget ?", cta: "Ouvrir le questionnaire (1 min) →" },
      it: { text: "Cerchi immobili in questo quartiere adatti al tuo budget?", cta: "Apri il questionario (1 min) →" },
      tr: { text: "Bu bölgede bütçenize ve hedefinize uygun mülk mü arıyorsunuz?", cta: "1 dk anketi aç →" },
      hi: { text: "क्या आप इस जिले में अपने बजट के अनुसार प्रॉपर्टी खोज रहे हैं?", cta: "1-मिनट क्विज़ खोलें →" },
      ur: { text: "کیا آپ اس علاقے میں اپنے بجٹ کے مطابق پراپرٹی تلاش کر رہے ہیں؟", cta: "1 منٹ کوئز کھولیں →" },
    };
    return map[lang] || map.en;
  }, [lang]);

  const district = useMemo(() => {
    return getLocalizedDistrict(initialDistrict, lang);
  }, [initialDistrict, lang]);

  const districtBuildings = useMemo(() => {
    return BUILDINGS.filter((b) => b.districtSlug === district.slug).map((b) =>
      getLocalizedBuilding(b, lang)
    );
  }, [district.slug, lang]);

  const dd = t.districtDetail;

  const getWalkabilityDisplay = (score?: string) => {
    if (!score) return "";
    const isHigh = score.includes("High") || score.includes("Превосходная") || score.includes("Высокая") || score.includes("عالية") || score.includes("极高") || score.includes("Hoch") || score.includes("Élevée") || score.includes("Alta") || score.includes("Yüksek") || score.includes("उच्च") || score.includes("بہترین");
    const isModerate = score.includes("Moderate") || score.includes("Средняя") || score.includes("Умеренная") || score.includes("متوسطة") || score.includes("中等") || score.includes("Moderat") || score.includes("Modérée") || score.includes("Moderata") || score.includes("Orta") || score.includes("मध्यम") || score.includes("درمیانی");
    const isCar = score.includes("Car-Dependent") || score.includes("Автомобильная") || score.includes("تعتمد على السيارات") || score.includes("依赖汽车") || score.includes("Auto-abhängig") || score.includes("Dépendant") || score.includes("Dipendente") || score.includes("Araç Bağımlı") || score.includes("कार पर निर्भर") || score.includes("گاڑی پر منحصر");

    const map: Record<string, { high: string; mod: string; car: string }> = {
      en: { high: "High (Pedestrian Boulevards)", mod: "Moderate (Within Clusters)", car: "Car-Dependent" },
      ru: { high: "Высокая (Пешеходные бульвары)", mod: "Умеренная (Внутри кластеров)", car: "Автомобильная зависимость" },
      ar: { high: "عالية (بوليفارد مشاة متكامل)", mod: "متوسطة (داخل المجمعات)", car: "تعتمد على السيارات" },
      zh: { high: "极高（人车分流林荫步道）", mod: "中等（区域组团内部步行）", car: "高度依赖汽车出行" },
      de: { high: "Hoch (Fußgänger-Boulevards)", mod: "Moderat (Innerhalb der Cluster)", car: "Auto-abhängig" },
      fr: { high: "Élevée (Boulevards piétons)", mod: "Modérée (Au sein des îlots)", car: "Dépendant de l'automobile" },
      it: { high: "Alta (Boulevard pedonali)", mod: "Moderata (All'interno dei cluster)", car: "Dipendente dall'auto" },
      tr: { high: "Yüksek (Yaya Bulvarları)", mod: "Orta (Kümeler İçi)", car: "Araç Bağımlı" },
      hi: { high: "उच्च (पैदल यात्री बुलेवार्ड)", mod: "मध्यम (क्लस्टर के भीतर)", car: "कार पर निर्भर" },
      ur: { high: "بہترین (پیدل راہداریاں اور بلیوارڈ)", mod: "درمیانی (کلسٹرز کے اندر)", car: "گاڑی پر منحصر" }
    };

    const dict = map[lang] || map.en;
    if (isHigh) return dict.high;
    if (isModerate) return dict.mod;
    if (isCar) return dict.car;
    return score;
  };

  return (
    <article className="min-h-screen bg-transparent text-[#0F172A] pb-24 transition-colors">
      <SchemaOrg type="district" district={district} />
      {/* Header */}
      <div className="border-b border-[#E2E8F0] bg-[#F1F5F9]/60 pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#78716C] mb-6 font-semibold">
            <Link href={lang === "en" ? "/" : `/${lang}/`} className="hover:text-[#8C6A48] transition-colors">
              {dd.breadcrumbHome}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <Link href={lang === "en" ? "/districts/" : `/${lang}/districts/`} className="hover:text-[#8C6A48] transition-colors">
              {dd.breadcrumbDistricts}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <span className="text-[#1C1917] font-bold">{district.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8C6A48] text-white shadow-soft-tint">
                  {dd.masterDeveloper}: {district.developer}
                </span>
                <span className="text-xs text-[#57534E] font-mono font-semibold bg-white px-2.5 py-1 rounded-full border border-[#DDD7CA]">
                  {district.iconicTowersCount}+ {dd.towersCount}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1C1917] tracking-tight">
                {district.name}
              </h1>

              <p className="text-base sm:text-lg text-[#57534E] max-w-3xl leading-relaxed">
                <LinkedText text={district.overview} lang={lang} excludeSlug={district.slug} />
              </p>
            </div>

            <div className="w-full sm:w-auto p-4 sm:p-5 rounded-2xl bg-white border border-[#E5DFD3] shadow-soft-tint flex items-center justify-between sm:justify-start gap-4 sm:gap-6 shrink-0">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#78716C] font-bold">
                  {dd.avgRentalYield}
                </div>
                <div className="text-2xl font-extrabold text-[#2D6A4F] font-mono mt-0.5">
                  {district.averageRoi}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* District Photography Showcase */}
        <div className="relative w-full h-80 sm:h-96 md:h-[440px] rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-float-card bg-[#0F172A] photo-gold-sheen">
          <Image
            src={district.image}
            alt={getDistrictImageAlt(district.name, lang)}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 z-10">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block text-xs uppercase font-mono font-bold tracking-wider bg-black/75 text-amber-300 px-3.5 py-1.5 rounded-full border border-amber-400/40 backdrop-blur-md shadow-md">
                {district.developer}
              </span>
              <h2 className="text-photo-title text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading tracking-tight" style={{ color: '#FFFFFF' }}>
                {district.name}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm text-white font-mono font-bold px-4 py-2 rounded-full bg-black/60 border border-white/30 backdrop-blur-md shadow-sm">
                {district.iconicTowersCount}+ {dd.towersCount}
              </span>
              <span className="px-4 py-2 rounded-full text-xs sm:text-sm font-bold font-mono bg-white text-[#059669] shadow-md">
                ROI: {district.averageRoi}
              </span>
            </div>
          </div>
        </div>

        {/* 1. Urban Masterplan & Architectural DNA */}
        <section className="p-8 rounded-3xl bg-white border border-[#E5DFD3] shadow-soft-tint space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                {dd.masterplanBadge}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917] mt-0.5">
                {dd.masterplanTitle}
              </h2>
            </div>
            <span className="text-xs font-mono text-[#78716C]">{dd.masterDeveloperAnalysis}</span>
          </div>
          <p className="text-base text-[#57534E] leading-relaxed max-w-4xl">
            <LinkedText text={district.urbanConcept || district.description} lang={lang} excludeSlug={district.slug} />
          </p>
          <div className="pt-2">
            <div className="text-xs font-bold text-[#78716C] uppercase tracking-wider mb-2">
              {dd.districtHighlights}:
            </div>
            <div className="flex flex-wrap gap-2">
              {district.keyLandmarks.map((lm) => (
                <span
                  key={lm}
                  className="px-3 py-1 rounded-lg bg-[#FAF8F5] text-xs font-semibold text-[#1C1917] border border-[#E5DFD3]"
                >
                  📍 {lm}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Micro-zones & Sub-districts */}
        {district.subZones && district.subZones.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                  {dd.subzonesSubtitle}
                </span>
                <h2 className="text-2xl font-bold text-[#1C1917] mt-0.5">
                  {dd.subzonesTitle}
                </h2>
              </div>
              <span className="text-xs font-mono font-bold text-[#8C6A48]">{dd.sqFtPrice}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {district.subZones.map((zone, idx) => (
                <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5DFD3] shadow-soft-tint space-y-3 flex flex-col justify-between break-words min-w-0">
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#EFECE4] text-[#8C6A48]">
                      {dd.zoneLabel} {idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#1C1917]">{zone.name}</h3>
                    <p className="text-xs text-[#57534E] leading-relaxed">{zone.character}</p>
                  </div>
                  <div className="pt-3 border-t border-[#EFECE4] space-y-2 text-xs">
                    <div>
                      <span className="text-[#78716C] block">{dd.avgPriceLabel}</span>
                      <span className="font-mono font-bold text-base text-[#1C1917]">{zone.pricePerSqFtAed}</span>
                    </div>
                    <div>
                      <span className="text-[#78716C] block">{dd.bestForLabel}</span>
                      <span className="font-medium text-[#57534E]">{zone.bestFor}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. Transit, Highway Access & Bottlenecks */}
        {district.transitAnalysis && (
          <section className="p-8 rounded-3xl bg-white border border-[#E5DFD3] shadow-soft-tint space-y-6">
            <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                  {dd.transitSubtitle}
                </span>
                <h2 className="text-2xl font-bold text-[#1C1917] mt-0.5">
                  {dd.transitTitle}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-[#EFECE4] text-[#8C6A48] border border-[#DDD7CA]">
                {dd.walkabilityLabel} {getWalkabilityDisplay(district.transitAnalysis.walkabilityScore)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] space-y-1.5 break-words min-w-0">
                <div className="font-bold text-sm text-[#1C1917] flex items-center gap-2">
                  <span>🛣️</span>
                  <span>{dd.highwayAccessLabel}</span>
                </div>
                <p className="text-[#57534E] leading-relaxed">{district.transitAnalysis.highwayAccess}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFF5F5] border border-[#FED7D7] space-y-1.5 break-words min-w-0">
                <div className="font-bold text-sm text-[#9E4732] flex items-center gap-2">
                  <span>⚠️</span>
                  <span>{dd.bottlenecksLabel}</span>
                </div>
                <p className="text-[#57534E] leading-relaxed">{district.transitAnalysis.rushHourBottleneck}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#EFECE4] space-y-1.5 break-words min-w-0">
                <div className="font-bold text-sm text-[#1C1917] flex items-center gap-2">
                  <span>🚇</span>
                  <span>{dd.publicTransitLabel}</span>
                </div>
                <p className="text-[#57534E] leading-relaxed">{district.transitAnalysis.publicTransit}</p>
              </div>
            </div>
          </section>
        )}

        {/* 4. Infrastructure & Operating Audit */}
        {district.infrastructureAudit && (
          <section className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E5DFD3] shadow-soft-tint space-y-6">
            <div className="border-b border-[#E5DFD3] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                {dd.infrastructureSubtitle}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917] mt-0.5">
                {dd.infrastructureTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white border border-[#E5DFD3]">
                <div className="text-[#78716C] font-semibold">{dd.chillerLabel}</div>
                <div className="text-sm font-bold text-[#1C1917] mt-1">{district.infrastructureAudit.chillerType}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E5DFD3]">
                <div className="text-[#78716C] font-semibold">{dd.stormwaterLabel}</div>
                <div className="text-sm font-bold text-[#1C1917] mt-1">{district.infrastructureAudit.stormwaterResilience}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E5DFD3]">
                <div className="text-[#78716C] font-semibold">{dd.serviceChargesLabel}</div>
                <div className="text-sm font-bold text-[#8C6A48] font-mono mt-1">{district.infrastructureAudit.serviceChargeRangeAed}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E5DFD3]">
                <div className="text-[#78716C] font-semibold">{dd.occupancyLabel}</div>
                <div className="text-sm font-bold text-[#2D6A4F] font-mono mt-1">{district.infrastructureAudit.occupancyRate}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E5DFD3] sm:col-span-2 md:col-span-4">
                <div className="text-[#78716C] font-semibold">{dd.tenantProfileLabel}</div>
                <div className="text-sm font-medium text-[#1C1917] mt-1">{district.infrastructureAudit.targetTenantProfile}</div>
              </div>
            </div>
          </section>
        )}

        {/* 5. Honest Investment Pros & Risks */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5DFD3] shadow-soft-tint space-y-4 break-words min-w-0">
            <h2 className="text-xl font-bold text-[#1C1917] flex items-center gap-2">
              <span className="text-[#2D6A4F]">✓</span>
              <span>{dd.prosTitle}</span>
            </h2>
            <ul className="space-y-3">
              {district.investmentPros.map((pro, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#57534E]">
                  <span className="w-5 h-5 rounded-full bg-[#2D6A4F]/15 text-[#2D6A4F] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5DFD3] shadow-soft-tint space-y-4 break-words min-w-0">
            <h2 className="text-xl font-bold text-[#9E4732] flex items-center gap-2">
              <span>⚠️</span>
              <span>{dd.risksTitle}</span>
            </h2>
            <ul className="space-y-3">
              {(district.investmentRisks || [
                dd.defaultRisk1,
                dd.defaultRisk2
              ]).map((risk, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#57534E]">
                  <span className="w-5 h-5 rounded-full bg-[#9E4732]/15 text-[#9E4732] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    !
                  </span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Investment & Livability Comparative Matrix */}
        {districtBuildings.length > 0 && (
          <InvestmentLivabilityMatrix
            buildings={districtBuildings}
            districtName={district.name}
          />
        )}

        {/* 6. Iconic Skyscrapers in this District */}
        <section className="space-y-6">
          <div className="flex justify-between items-end border-b border-[#E5DFD3] pb-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                {dd.architecturalPortfolio}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917] mt-0.5">
                {dd.iconicTowersInDistrict} {district.name}
              </h2>
            </div>
            <span className="text-xs text-[#8C6A48] font-mono font-bold bg-[#EFECE4] px-3 py-1 rounded-full border border-[#DDD7CA]">
              {districtBuildings.length} {dd.towersCount}
            </span>
          </div>

          {districtBuildings.length === 0 ? (
            <p className="text-[#78716C] text-sm italic py-8">
              {t.catalog.noMatch}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {districtBuildings.map((building) => (
                <Link
                  key={building.id}
                  href={localeHref(`/buildings/${building.slug}/`, lang)}
                  className="rounded-2xl border border-[#E5DFD3] bg-white overflow-hidden flex flex-col justify-between hover:border-[#8C6A48] shadow-soft-tint hover:shadow-medium-tint transition-all group"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#EFECE4] photo-gold-sheen">
                    <Image
                      src={building.image}
                      alt={getBuildingImageAlt(building.name, building.district, lang)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono bg-black/75 text-white border border-white/20 backdrop-blur-md">
                        {building.heightMeters} m
                      </span>
                    </div>
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <span className="text-xs text-white font-mono px-2 py-0.5 rounded bg-black/75 border border-white/20 backdrop-blur-md">
                        {building.yearBuilt}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#1C1917] group-hover:text-[#8C6A48] transition-colors">
                        {building.name}
                      </h3>
                      <p className="text-xs text-[#57534E] line-clamp-3 mt-1.5 leading-relaxed">
                        {building.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EFECE4] flex items-center justify-between text-xs font-bold text-[#8C6A48]">
                      <span>{t.buildingCard.viewDetails}</span>
                      <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Related District Comparisons */}
        {(() => {
          const relatedComparisons = DISTRICT_COMPARISONS.filter(
            (c) => c.leftSlug === initialDistrict.slug || c.rightSlug === initialDistrict.slug
          );
          if (relatedComparisons.length === 0) return null;
          const cmpLabels = COMPARE_UI_LABELS[lang] || COMPARE_UI_LABELS.en;
          return (
            <section className="space-y-4">
              <div className="border-b border-[#E5DFD3] pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                  {cmpLabels.hubBadge}
                </span>
                <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
                  {cmpLabels.hubTitle}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedComparisons.map((c) => {
                  const leftRaw = DISTRICTS.find((d) => d.slug === c.leftSlug);
                  const rightRaw = DISTRICTS.find((d) => d.slug === c.rightSlug);
                  if (!leftRaw || !rightRaw) return null;
                  const left = getLocalizedDistrict(leftRaw, lang);
                  const right = getLocalizedDistrict(rightRaw, lang);
                  return (
                    <Link
                      key={c.slug}
                      href={localeHref(`/compare/${c.slug}/`, lang)}
                      className="p-5 rounded-2xl border border-[#E5DFD3] bg-white hover:border-[#8C6A48] shadow-soft-tint transition-all flex items-center justify-between gap-4 group"
                    >
                      <span className="text-sm font-bold text-[#1C1917] group-hover:text-[#8C6A48] transition-colors">
                        {left.name} <span className="text-[#8C6A48] font-mono text-xs mx-1">{cmpLabels.vsLabel}</span> {right.name}
                      </span>
                      <span className="text-xs font-bold text-[#8C6A48] shrink-0 group-hover:translate-x-1 transition-transform">
                        {cmpLabels.openComparison} &rarr;
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {/* Contextual Quiz Bridge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-6 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F5]">
          <span className="text-sm text-[#475569] font-medium">
            {quizBridge.text}
          </span>
          <button
            type="button"
            onClick={() => {
              trackEvent("open_quiz_from_district", { district: district.slug, district_name: district.name });
              setIsQuizOpen(true);
            }}
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#8C6A48] hover:bg-[#6D5135] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer"
          >
            {quizBridge.cta}
          </button>
        </div>
      </div>
      <PropertyQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        targetTower={district.name}
      />
    </article>
  );
}
