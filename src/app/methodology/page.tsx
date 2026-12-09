import React from "react";
import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
import MethodologyClient from "@/components/MethodologyClient";
import { getSeoAlternates } from "@/lib/seoAlternates";

export const metadata: Metadata = {
  title: "Investment & Engineering Methodology | Dubai Architecture Index",
  description:
    "Official calculation methodology, Dubai Land Department (DLD) open data validation, HOA service charge auditing, and RERA licensed brokerage partnership compliance.",
  alternates: getSeoAlternates("/methodology/"),
};

export const dynamic = "force-static";

export default function MethodologyPage() {
  return (
    <>
      <SchemaOrg
        type="breadcrumbs"
        breadcrumbs={[
          { name: "Home", url: "https://dubai-architecture.info/" },
          { name: "Methodology & DLD Compliance", url: "https://dubai-architecture.info/methodology/" },
        ]}
      />
      <MethodologyClient />
    </>
  );
}
