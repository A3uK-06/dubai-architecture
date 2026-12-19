import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DISTRICT_COMPARISONS } from "@/data/comparisons";
import { DISTRICTS } from "@/data/districts";
import CompareDistrictClient from "@/components/CompareDistrictClient";
import { getSeoAlternates } from "@/lib/seoAlternates";

export const dynamic = "force-static";

export function generateStaticParams() {
  return DISTRICT_COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmp = DISTRICT_COMPARISONS.find((c) => c.slug === slug);
  if (!cmp) return {};
  const left = DISTRICTS.find((d) => d.slug === cmp.leftSlug);
  const right = DISTRICTS.find((d) => d.slug === cmp.rightSlug);
  if (!left || !right) return {};

  return {
    title: `${left.name} vs ${right.name}: Yield, Service Charges & Audit | Dubai Architecture`,
    description: `Side-by-side comparison of ${left.name} and ${right.name} using DLD yields, service charges, occupancy, walkability, and known risks.`,
    alternates: getSeoAlternates(`/compare/${cmp.slug}/`),
  };
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cmp = DISTRICT_COMPARISONS.find((c) => c.slug === slug);
  if (!cmp) notFound();

  const left = DISTRICTS.find((d) => d.slug === cmp.leftSlug);
  const right = DISTRICTS.find((d) => d.slug === cmp.rightSlug);
  if (!left || !right) notFound();

  return (
    <CompareDistrictClient
      comparison={cmp}
      leftDistrict={left}
      rightDistrict={right}
    />
  );
}
