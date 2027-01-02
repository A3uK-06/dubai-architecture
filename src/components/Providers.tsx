"use client";

import React, { ReactNode } from "react";
import { LangProvider } from "../context/LangContext";
import { CurrencyProvider } from "../context/CurrencyContext";
import { LanguageCode } from "../i18n/languages";

export default function Providers({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang?: LanguageCode;
}) {
  return (
    <LangProvider initialLang={initialLang}>
      <CurrencyProvider>{children}</CurrencyProvider>
    </LangProvider>
  );
}
