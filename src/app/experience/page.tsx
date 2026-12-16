import type { Metadata } from "next";
import ExperienceView from "@/views/Experience";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("en").ui.meta.experience };

export default function ExperiencePage() {
  return <ExperienceView lang="en" />;
}
