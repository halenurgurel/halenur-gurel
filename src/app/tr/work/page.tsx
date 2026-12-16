import type { Metadata } from "next";
import WorkView from "@/views/Work";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("tr").ui.meta.work };

export default function WorkPage() {
  return <WorkView lang="tr" />;
}
