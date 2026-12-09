"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { localeHref } from "@/i18n/languages";
import { METHODOLOGY_I18N } from "@/data/localizedMethodology";

export default function MethodologyClient() {
  const { lang, t } = useLang();
  const m = METHODOLOGY_I18N[lang] || METHODOLOGY_I18N.en;
  const homeUrl = localeHref("/", lang);

  return (
    <article className="min-h-screen bg-transparent text-[#0F172A] pb-24">
      {/* Header Banner */}
      <div className="border-b border-[#E2E8F0] bg-[#F1F5F9]/60 pt-12 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center gap-2 text-xs text-[#78716C] font-semibold">
            <Link href={homeUrl} className="hover:text-[#8C6A48] transition-colors">
              {t.nav.home}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <span className="text-[#1C1917] font-bold">{m.badge}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8C6A48] text-white">
              {m.badge}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white text-[#57534E] border border-[#DDD7CA]">
              {m.badgeEst}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            {m.title}
          </h1>
          <p className="text-base sm:text-lg text-[#57534E] max-w-3xl leading-relaxed">
            {m.subtitle}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Section 1: Gross vs Net Yield */}
        <section className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E5DFD3] shadow-soft-tint space-y-5">
          <div className="border-b border-[#E5DFD3] pb-3">
            <h2 className="text-2xl font-bold text-[#1C1917]">{m.sec1Title}</h2>
          </div>

          <p className="text-sm text-[#44403C] leading-relaxed">{m.sec1Desc}</p>

          <div className="p-5 rounded-2xl bg-white border border-[#DDD7CA] space-y-2 font-mono text-xs sm:text-sm">
            <div className="text-[#8C6A48] font-bold">{m.formulaLabel}</div>
            <div className="text-[#1C1917] bg-[#FAF8F5] p-3 rounded-xl border border-[#E5DFD3] overflow-x-auto">
              {m.formulaText}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
            <div className="p-4 rounded-xl bg-white border border-[#DDD7CA]">
              <strong className="text-[#1C1917] block font-bold text-sm mb-1">
                {m.serviceChargesLabel}
              </strong>
              <p className="text-[#57534E]">{m.serviceChargesDesc}</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#DDD7CA]">
              <strong className="text-[#1C1917] block font-bold text-sm mb-1">
                {m.chillerLabel}
              </strong>
              <p className="text-[#57534E]">{m.chillerDesc}</p>
            </div>
          </div>
        </section>

        {/* Section 2: Data Sources */}
        <section className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E5DFD3] shadow-soft-tint space-y-5">
          <div className="border-b border-[#E5DFD3] pb-3">
            <h2 className="text-2xl font-bold text-[#1C1917]">{m.sec2Title}</h2>
          </div>

          <p className="text-sm text-[#44403C] leading-relaxed">{m.sec2Desc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-white border border-[#DDD7CA] space-y-2">
              <span className="text-xl">🏛️</span>
              <h3 className="font-bold text-[#1C1917]">{m.dldTitle}</h3>
              <p className="text-[#57534E] leading-relaxed">{m.dldDesc}</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#DDD7CA] space-y-2">
              <span className="text-xl">📊</span>
              <h3 className="font-bold text-[#1C1917]">{m.reraTitle}</h3>
              <p className="text-[#57534E] leading-relaxed">{m.reraDesc}</p>
            </div>
          </div>
        </section>

        {/* Section 3: Regulatory Execution */}
        <section className="p-8 rounded-3xl bg-white border border-[#E5DFD3] shadow-soft-tint space-y-4">
          <div className="border-b border-[#E5DFD3] pb-3">
            <h2 className="text-2xl font-bold text-[#1C1917]">{m.sec3Title}</h2>
          </div>
          <p className="text-sm text-[#44403C] leading-relaxed">{m.sec3Desc1}</p>
          <p className="text-sm text-[#44403C] leading-relaxed">{m.sec3Desc2}</p>
        </section>

        {/* Section 4: Golden Visa */}
        <section className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E5DFD3] shadow-soft-tint space-y-4">
          <div className="border-b border-[#E5DFD3] pb-3">
            <h2 className="text-2xl font-bold text-[#1C1917]">{m.sec4Title}</h2>
          </div>
          <p className="text-sm text-[#44403C] leading-relaxed">{m.sec4Desc}</p>
          <div className="pt-2 text-xs font-mono text-[#78716C]">{m.reraRef}</div>
        </section>
      </div>
    </article>
  );
}
