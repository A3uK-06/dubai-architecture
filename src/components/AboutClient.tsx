"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import { localeHref } from "@/i18n/languages";
import { ABOUT_PAGE_I18N } from "@/data/localizedStaticPages";

export default function AboutClient() {
  const { lang } = useLang();
  const c = ABOUT_PAGE_I18N[lang] || ABOUT_PAGE_I18N.en;

  return (
    <article className="min-h-screen bg-transparent text-[#0F172A] pb-24">
      <div className="border-b border-[#E2E8F0] bg-[#F1F5F9]/60 pt-12 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center gap-2 text-xs text-[#78716C] font-semibold">
            <Link href={localeHref("/", lang)} className="hover:text-[#8C6A48] transition-colors">
              {c.breadcrumbHome}
            </Link>
            <span className="text-[#DDD7CA]">/</span>
            <span className="text-[#1C1917] font-bold">{c.breadcrumbCurrent}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8C6A48] text-white">
              {c.badgePrimary}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white text-[#57534E] border border-[#DDD7CA]">
              {c.badgeSecondary}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            {c.title}
          </h1>
          <p className="text-base sm:text-lg text-[#57534E] max-w-3xl leading-relaxed">
            {c.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        {c.sections.map((sec, idx) => (
          <section
            key={idx}
            className={`p-8 rounded-3xl border border-[#E5DFD3] shadow-soft-tint space-y-4 ${
              idx % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]"
            }`}
          >
            <div className="border-b border-[#E5DFD3] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
                {sec.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917] mt-1">{sec.heading}</h2>
            </div>

            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                {p}
              </p>
            ))}

            {sec.bullets && (
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#44403C] pt-2">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2">
                    <span className="text-[#8C6A48] font-bold mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.callout && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 leading-relaxed">
                {sec.callout}
              </div>
            )}
          </section>
        ))}

        <div className="pt-2">
          <Link
            href={localeHref(c.ctaHref, lang)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1E293B] transition-colors"
          >
            {c.ctaLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
