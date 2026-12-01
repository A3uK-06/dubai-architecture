import React from "react";
import type { Metadata } from "next";
import PropertyQuizStandalone from "@/components/PropertyQuizStandalone";
import { getSeoAlternates } from "@/lib/seoAlternates";

export const metadata: Metadata = {
  title: "Dubai Real Estate Investment Quiz | Personalized Tower Matcher",
  description:
    "Take a 1-minute interactive quiz to match Dubai skyscrapers and luxury residences to your investment budget, target rental yield, currency, and UAE Golden Visa goals.",
  alternates: getSeoAlternates("/quiz/"),
  openGraph: {
    title: "Dubai Real Estate Investment Quiz | Dubai Architecture",
    description: "Personalized specification of Dubai towers and residential communities by budget, currency, and ROI targets.",
    url: "https://dubai-architecture.info/quiz/",
    siteName: "Dubai Architecture",
    type: "website",
    images: [
      {
        url: "https://dubai-architecture.info/images/hero-dubai-skyline.jpg",
        width: 1200,
        height: 630,
        alt: "Dubai Property Investment Quiz",
      },
    ],
  },
};

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <PropertyQuizStandalone />
      </div>
    </div>
  );
}
