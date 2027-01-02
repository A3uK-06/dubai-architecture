import React from "react";
import Providers from "@/components/Providers";
import { LanguageCode } from "@/i18n/languages";

export const NON_EN_LANGS: LanguageCode[] = [
  "ru",
  "ar",
  "hi",
  "zh",
  "de",
  "fr",
  "ur",
  "it",
  "tr",
];

export function generateStaticParams() {
  return NON_EN_LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = (NON_EN_LANGS.includes(lang as LanguageCode)
    ? lang
    : "en") as LanguageCode;

  return <Providers initialLang={safeLang}>{children}</Providers>;
}
