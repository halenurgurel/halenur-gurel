import type { Metadata } from "next";
import BrandContentView from "@/views/BrandContent";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("tr").ui.meta.brandContent };

export default function BrandContentPage() {
  return <BrandContentView lang="tr" />;
}
