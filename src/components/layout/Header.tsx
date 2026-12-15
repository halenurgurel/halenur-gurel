"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";
import { nav, site } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-7 sm:px-8">
      <Link
        href="/"
        className="font-display text-[22px] font-semibold tracking-[0.32em]"
      >
        {site.shortName}
      </Link>
      <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[13px] font-semibold uppercase tracking-[0.14em]">
        {nav.map((item) => {
          const active =
            item.href.startsWith("/") &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`));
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
      </nav>
    </header>
  );
}
