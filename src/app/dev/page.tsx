import type { Metadata } from "next";
import DevView from "@/views/Dev";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("en").ui.meta.dev };

export default function DevPage() {
  return <DevView lang="en" />;
}
