import type { Metadata } from "next";
import MyChannelsView from "@/views/MyChannels";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("tr").ui.meta.myChannels };

export default function MyChannelsPage() {
  return <MyChannelsView lang="tr" />;
}
