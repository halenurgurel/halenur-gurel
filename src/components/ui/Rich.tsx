import Link from "next/link";
import { localHref, type Lang } from "@/lib/i18n";

/* Renders a copy string with light markup from data.ts:
   **bold**, ^^coral label^^ and [link text](/path or https://...). Internal links get the page language. */
export default function Rich({ text, lang = "en" }: { text: string; lang?: Lang }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\^\^[^^]+\^\^|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("^^") && part.endsWith("^^"))
          return (
            <strong key={i} className="text-coral-dark">
              {part.slice(2, -2)}
            </strong>
          );
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "font-semibold underline decoration-1 underline-offset-[3px]";
          return href.startsWith("/") ? (
            <Link key={i} href={localHref(lang, href)} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noreferrer" className={cls}>
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}
