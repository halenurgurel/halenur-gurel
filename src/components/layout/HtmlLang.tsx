"use client";

import { useEffect } from "react";

/* The root layout says lang="en"; the Turkish pages switch it to "tr" while they are open. */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [lang]);
  return null;
}
