import * as en from "./data";
import * as trData from "./data.tr";

export type Lang = "en" | "tr";
export type Content = typeof en;

/* The Turkish file must have exactly the same shape as the English one. */
const tr: Content = trData;

export function getContent(lang: Lang): Content {
  return lang === "tr" ? tr : en;
}

/* Turns a site path into the same page in the given language: "/work" -> "/tr/work". */
export function localHref(lang: Lang, path: string): string {
  if (lang === "en" || !path.startsWith("/")) return path;
  return path === "/" ? "/tr" : `/tr${path}`;
}

/* Fills "{n}" in a text: fill("Swipe for {n} slides", 6). */
export function fill(text: string, n: string | number): string {
  return text.replace("{n}", String(n));
}
