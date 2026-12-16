import type { Metadata } from "next";
import DevView from "@/views/Dev";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("tr").ui.meta.dev };

export default function DevPage() {
  return <DevView lang="tr" />;
}
