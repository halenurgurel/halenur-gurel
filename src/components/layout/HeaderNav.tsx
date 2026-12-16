"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";

type Lang = "en" | "tr";

/* Strips the "/tr" prefix so both languages share one path. */
function basePath(pathname: string) {
  if (pathname === "/tr") return "/";
  return pathname.startsWith("/tr/") ? pathname.slice(3) : pathname;
}

function inLang(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/tr" : `/tr${path}`;
}

export default function HeaderNav({
  items,
  lang,
  switchLabel,
  switchTitle,
}: {
  items: { label: string; href: string }[];
  lang: Lang;
  switchLabel: string;
  switchTitle: string;
}) {
  const path = basePath(usePathname());
  const otherLang: Lang = lang === "en" ? "tr" : "en";

  return (
    <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] font-semibold uppercase tracking-[0.14em]">
      {items.map((item) => {
        const target = basePath(item.href);
        const active =
          item.href.startsWith("/") && (path === target || path.startsWith(`${target}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cx(active && "text-gold")}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
      <Link
        href={inLang(otherLang, path)}
        hrefLang={otherLang}
        lang={otherLang}
        title={switchTitle}
        className="rounded-full border-[1.5px] border-current px-3 py-1 tracking-[0.1em]"
      >
        {switchLabel}
      </Link>
    </nav>
  );
}
