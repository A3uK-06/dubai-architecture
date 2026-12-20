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

  return (
    <div className="design-test-no-borders">
      <style>{`
        .design-test-no-borders *:not(button):not(button *):not([role="button"]):not([role="button"] *):not(input):not(select):not(textarea) {
          border-color: transparent !important;
          --tw-ring-color: transparent !important;
          --tw-ring-shadow: 0 0 #0000 !important;
        }
      `}</style>
      <BuildingDetailClient initialBuilding={building} />
    </div>
  );
}
