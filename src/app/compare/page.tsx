import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { DISTRICT_COMPARISONS } from "@/data/comparisons";
import { DISTRICTS } from "@/data/districts";
import { getSeoAlternates } from "@/lib/seoAlternates";

export const metadata: Metadata = {
  title: "Dubai District & Tower Comparisons | Data-Driven Analysis",
  description:
    "Side-by-side comparisons of Dubai districts and skyscrapers using DLD metrics, service charges, rental yields, and infrastructure audits.",
  alternates: getSeoAlternates("/compare/"),
};

export const dynamic = "force-static";

export default function CompareHubPage() {
  return (
    <section className="min-h-screen py-12 md:py-20 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E5DFD3] text-[11px] font-mono font-bold uppercase tracking-wider text-[#8C6A48]">
            Side-by-Side Analysis
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Dubai District &amp; Tower Comparisons
          </h1>
          <p className="text-sm sm:text-base text-[#475569] max-w-2xl leading-relaxed">
            Objective, data-driven comparisons using DLD metrics, service charges, yields, and infrastructure audits — no registration required.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DISTRICT_COMPARISONS.map((cmp) => {
            const left = DISTRICTS.find((d) => d.slug === cmp.leftSlug);
            const right = DISTRICTS.find((d) => d.slug === cmp.rightSlug);
            if (!left || !right) return null;
            return (
              <Link
                key={cmp.slug}
                href={`/compare/${cmp.slug}/`}
                className="p-6 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#8C6A48] transition-all shadow-sm hover:shadow-md space-y-3 group"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-[#8C6A48]">
                  District vs District
                </div>
                <h2 className="text-xl font-bold text-[#0F172A] group-hover:text-[#8C6A48] transition-colors">
                  {left.name} vs {right.name}
                </h2>
                <div className="text-xs font-mono text-[#64748B]">
                  {left.averageRoi} vs {right.averageRoi}
                </div>
                <div className="pt-2 text-xs font-bold text-[#8C6A48]">
                  Open Comparison &rarr;
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
