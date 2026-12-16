import type { Metadata } from "next";
import JourneyView from "@/views/Journey";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("en").ui.meta.journey };

export default function JourneyPage() {
  return <JourneyView lang="en" />;
}
