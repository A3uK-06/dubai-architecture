"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { BUILDINGS } from "@/data/buildings";
import { DISTRICTS } from "@/data/districts";
import { DEVELOPERS } from "@/data/developers";
import { LanguageCode, localeHref } from "@/i18n/languages";

interface EntityRule {
  pattern: string;
  href: string;
  slug: string;
}

const DISTRICT_ALIASES: Record<string, string[]> = {
  "dubai-marina": ["Дубай Марине", "Дубай Марины", "Дубай Марина", "دبي مارينا", "迪拜码头"],
  "business-bay": ["Бизнес-Бэй", "Бизнес Бэй", "الخليج التجاري", "商业湾"],
  "downtown-dubai": ["Даунтауне Дубая", "Даунтаун Дубая", "Даунтаун Дубай", "Даунтауна", "وسط مدينة دبي", "迪拜市中心"],
  "palm-jumeirah": ["Palm Jumeirah", "Пальме Джумейра", "Пальма Джумейра", "نخلة جميرا", "朱美拉棕榈岛"],
  "creek-harbour": ["Dubai Creek Harbour", "Крик Харбор", "خور دبي"],
  "jlt": ["Jumeirah Lakes Towers", "JLT"],
  "jvc": ["Jumeirah Village Circle", "JVC"],
  "difc": ["DIFC"],
  "jbr": ["Jumeirah Beach Residence", "JBR"],
  "bluewaters-island": ["Bluewaters Island", "Bluewaters"],
  "city-walk": ["City Walk"],
  "dubai-harbour": ["Dubai Harbour", "Дубай Харбор"],
  "rashid-yachts-and-marina": ["Rashid Yachts & Marina", "Mina Rashid"],
};

const BUILDING_ALIASES: Record<string, string[]> = {
  "peninsula-five": ["Peninsula Five", "Peninsula"],
};

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildRules(lang: LanguageCode, excludeSlug?: string): EntityRule[] {
  const map = new Map<string, EntityRule>();

  const add = (label: string, path: string, slug: string) => {
    const clean = label.trim();
    if (!clean || clean.length < 3) return;
    if (excludeSlug && slug === excludeSlug) return;
    const key = clean.toLowerCase();
    if (!map.has(key)) {
      map.set(key, { pattern: clean, href: localeHref(path, lang), slug });
    }
  };

  for (const b of BUILDINGS) {
    add(b.name, `/buildings/${b.slug}/`, b.slug);
    for (const alias of BUILDING_ALIASES[b.slug] || []) {
      add(alias, `/buildings/${b.slug}/`, b.slug);
    }
  }

  for (const d of DISTRICTS) {
    add(d.name, `/districts/${d.slug}/`, d.slug);
    for (const alias of DISTRICT_ALIASES[d.slug] || []) {
      add(alias, `/districts/${d.slug}/`, d.slug);
    }
  }

  for (const dev of DEVELOPERS) {
    add(dev.name, `/developers/${dev.slug}/`, dev.slug);
  }

  // Sort longest first so "Six Senses Residences Dubai Marina" matches before "Dubai Marina"
  return Array.from(map.values()).sort((a, b) => b.pattern.length - a.pattern.length);
}

export default function LinkedText({
  text,
  lang,
  excludeSlug,
}: {
  text: string;
  lang: LanguageCode;
  excludeSlug?: string;
}) {
  const { regex, lookup } = useMemo(() => {
    const rules = buildRules(lang, excludeSlug);
    const lkp = new Map<string, string>();
    for (const r of rules) {
      lkp.set(r.pattern.toLowerCase(), r.href);
    }
    const source = rules.map((r) => escapeRegex(r.pattern)).join("|");
    return {
      regex: source ? new RegExp(`(${source})`, "gi") : null,
      lookup: lkp,
    };
  }, [lang, excludeSlug]);

  if (!regex || !text) return <>{text}</>;

  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) => {
        const href = lookup.get(part.toLowerCase());
        if (!href) return <React.Fragment key={i}>{part}</React.Fragment>;
        return (
          <Link
            key={i}
            href={href}
            className="underline decoration-[#8C6A48]/50 underline-offset-2 hover:text-[#8C6A48] hover:decoration-[#8C6A48] transition-colors"
          >
            {part}
          </Link>
        );
      })}
    </>
  );
}
