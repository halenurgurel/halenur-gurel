import type { Metadata } from "next";
import CustomerRelationsView from "@/views/CustomerRelations";
import { getContent } from "@/lib/i18n";

export const metadata: Metadata = { title: getContent("tr").ui.meta.customerRelations };

export default function CustomerRelationsPage() {
  return <CustomerRelationsView lang="tr" />;
}
