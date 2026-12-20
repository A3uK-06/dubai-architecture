import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUILDINGS } from "@/data/buildings";
import BuildingDetailClient from "@/components/BuildingDetailClient";

export const metadata: Metadata = {
  title: "Design Test — 23 Marina",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignTestPage() {
  const building = BUILDINGS.find((b) => b.slug === "23-marina");

  if (!building) {
    notFound();
  }

  return <BuildingDetailClient initialBuilding={building} />;
}
