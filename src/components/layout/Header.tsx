import Link from "next/link";
import { getContent, localHref, type Lang } from "@/lib/i18n";
import HeaderNav from "./HeaderNav";

export default function Header({ lang = "en" }: { lang?: Lang }) {
  const { nav, site, ui } = getContent(lang);

  return (
    <header className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-7 sm:px-8">
      <Link
        href={localHref(lang, "/")}
        className="font-display text-[22px] font-semibold tracking-[0.32em]"
      >
        {site.shortName}
      </Link>
      <HeaderNav
        items={nav}
        lang={lang}
        switchLabel={ui.langSwitch.label}
        switchTitle={ui.langSwitch.title}
      />
    </header>
  );
}
