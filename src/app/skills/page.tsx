import type { Metadata } from "next";
import SkillsView from "@/views/Skills";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("en").ui.meta.skills };

export default function SkillsPage() {
  return <SkillsView lang="en" />;
}
