"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { District } from "@/data/districts";
import { BUILDINGS } from "@/data/buildings";
import { COMPARE_UI_LABELS, DistrictComparison } from "@/data/comparisons";
import { useLang } from "@/context/LangContext";
import { localeHref } from "@/i18n/languages";
import { getLocalizedDistrict, getLocalizedBuilding } from "@/data/localizedContent";
import PropertyQuizModal from "@/components/PropertyQuizModal";
import { trackEvent } from "@/lib/analytics";

interface CompareDistrictClientProps {
  comparison: DistrictComparison;
  leftDistrict: District;
  rightDistrict: District;
}

export default function CompareDistrictClient({
  comparison,
  leftDistrict,
  rightDistrict,
}: CompareDistrictClientProps) {
  const { lang } = useLang();
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const ui = COMPARE_UI_LABELS[lang] || COMPARE_UI_LABELS.en;
  const left = useMemo(() => getLocalizedDistrict(leftDistrict, lang), [leftDistrict, lang]);
  const right = useMemo(() => getLocalizedDistrict(rightDistrict, lang), [rightDistrict, lang]);

  const leftBuildings = useMemo(
    () => BUILDINGS.filter((b) => b.districtSlug === leftDistrict.slug).slice(0, 4).map((b) => getLocalizedBuilding(b, lang)),
    [leftDistrict.slug, lang]
  );
  const rightBuildings = useMemo(
    () => BUILDINGS.filter((b) => b.districtSlug === rightDistrict.slug).slice(0, 4).map((b) => getLocalizedBuilding(b, lang)),
    [rightDistrict.slug, lang]
  );

  const rows: { label: string; leftVal: string; rightVal: string; highlight?: boolean }[] = [
    { label: ui.avgYield, leftVal: left.averageRoi || "—", rightVal: right.averageRoi || "—", highlight: true },
    { label: ui.serviceCharge, leftVal: left.infrastructureAudit?.serviceChargeRangeAed || "—", rightVal: right.infrastructureAudit?.serviceChargeRangeAed || "—" },
    { label: ui.occupancy, leftVal: left.infrastructureAudit?.occupancyRate || "—", rightVal: right.infrastructureAudit?.occupancyRate || "—" },
    { label: ui.chillerType, leftVal: left.infrastructureAudit?.chillerType || "—", rightVal: right.infrastructureAudit?.chillerType || "—" },
    { label: ui.walkability, leftVal: left.transitAnalysis?.walkabilityScore ? `${left.transitAnalysis.walkabilityScore}` : "—", rightVal: right.transitAnalysis?.walkabilityScore ? `${right.transitAnalysis.walkabilityScore}` : "—" },
    { label: ui.towersAudited, leftVal: `${BUILDINGS.filter((b) => b.districtSlug === leftDistrict.slug).length}`, rightVal: `${BUILDINGS.filter((b) => b.districtSlug === rightDistrict.slug).length}` },
    { label: ui.tenantProfile, leftVal: left.infrastructureAudit?.targetTenantProfile || "—", rightVal: right.infrastructureAudit?.targetTenantProfile || "—" },
  ];

  return (
    <article className="min-h-screen bg-transparent py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back link */}
        <div>
          <Link
            href={localeHref("/compare/", lang)}
            className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            {ui.backToHub}
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] text-[11px] font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
            {ui.hubBadge}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            {left.name} <span className="text-[#8C6A48] font-mono text-2xl sm:text-3xl align-middle mx-1">{ui.vsLabel}</span> {right.name}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] max-w-3xl leading-relaxed">
            {ui.hubSubtitle}
          </p>
        </header>

        {/* Side-by-side Verdict Table */}
        <section className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                <th className="py-4 px-4 font-mono uppercase tracking-wider text-[11px] text-[#64748B] w-1/4">{ui.metricCol}</th>
                <th className="py-4 px-4 font-bold text-sm sm:text-base w-[37.5%]">{left.name}</th>
                <th className="py-4 px-4 font-bold text-sm sm:text-base w-[37.5%]">{right.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-[#FAF8F5]/60 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-[#64748B] align-top">{row.label}</td>
                  <td className={`py-3.5 px-4 align-top ${row.highlight ? "font-mono font-bold text-[#059669]" : "text-[#0F172A]"}`}>
                    {row.leftVal}
                  </td>
                  <td className={`py-3.5 px-4 align-top ${row.highlight ? "font-mono font-bold text-[#059669]" : "text-[#0F172A]"}`}>
                    {row.rightVal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Strengths & Risks */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[left, right].map((d) => (
            <div key={d.slug} className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-5">
              <div className="flex flex-col gap-1.5 border-b border-[#E2E8F0] pb-3">
                <h2 className="text-xl font-bold text-[#0F172A] leading-snug">{d.name}</h2>
                <Link
                  href={localeHref(`/districts/${d.slug}/`, lang)}
                  className="text-xs font-bold text-[#8C6A48] hover:text-[#6D5135] w-fit transition-colors"
                >
                  {ui.viewDistrictGuide(d.name)}
                </Link>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#059669]">
                  {ui.prosTitle}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  {d.investmentPros.slice(0, 4).map((pro, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[#059669] font-bold shrink-0">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#F1F5F9]">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#9E4732]">
                  {ui.risksTitle}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  {d.investmentRisks.slice(0, 4).map((con, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[#9E4732] font-bold shrink-0">!</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* Audited Buildings in Each District */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { d: left, list: leftBuildings },
            { d: right, list: rightBuildings },
          ].map(({ d, list }) => (
            <div key={d.slug} className="space-y-3">
              <h2 className="text-lg font-bold text-[#0F172A]">
                {ui.topBuildingsTitle(d.name)}
              </h2>
              <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
                {list.map((b) => (
                  <Link
                    key={b.id}
                    href={localeHref(`/buildings/${b.id}/`, lang)}
                    className="flex items-center justify-between px-4 py-3 hover:bg-[#FAF8F5] transition-colors text-xs sm:text-sm"
                  >
                    <span className="font-semibold text-[#0F172A]">{b.name}</span>
                    <span className="font-mono text-[#059669] font-semibold">{b.investmentYield || "—"}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Honest Quiz Bridge after Full Comparison */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-6 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F5]">
          <span className="text-sm text-[#475569] font-medium">
            {ui.quizBridgeText}
          </span>
          <button
            type="button"
            onClick={() => {
              trackEvent("open_quiz_from_compare_page", { comparison: comparison.slug });
              setIsQuizOpen(true);
            }}
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#8C6A48] hover:bg-[#6D5135] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer"
          >
            {ui.quizBridgeCta}
          </button>
        </div>
      </div>

      <PropertyQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        targetTower={`${left.name} vs ${right.name}`}
      />
    </article>
  );
}
