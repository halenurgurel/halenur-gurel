import type { Metadata } from "next";
import HtmlLang from "@/components/layout/HtmlLang";
import { getContent } from "@/lib/i18n";

const { ui, site } = getContent("tr");

export const metadata: Metadata = {
  title: {
    absolute: ui.meta.siteTitle,
    template: `%s · ${site.name}`,
  },
  description: ui.meta.description,
  openGraph: {
    title: ui.meta.siteTitle,
    description: ui.meta.description,
    siteName: site.name,
    images: [{ url: "/halenur-gurel.jpg", alt: site.name }],
    locale: ui.meta.locale,
    type: "website",
  },
};

export default function TurkishLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HtmlLang lang="tr" />
      {children}
    </>
  );
}
