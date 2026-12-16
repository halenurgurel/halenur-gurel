import Link from "next/link";
import type { Tone } from "@/lib/data";
import type { Content } from "@/lib/i18n";
import { cx } from "@/lib/cx";

export const toneStyles: Record<Tone, { card: string; text: string }> = {
  coral: { card: "bg-coral-dark text-white", text: "text-blush" },
  navy: { card: "bg-navy text-white", text: "text-sub" },
  paper: { card: "bg-paper text-ink", text: "text-muted" },
  sand: { card: "bg-sand text-ink", text: "text-muted" },
};

/* Compact work card used on Home. */
export default function WorkCard({ card }: { card: Content["workCards"][number] }) {
  const tone = toneStyles[card.tone];
  return (
    <Link
      href={card.href}
      className={cx("flex min-h-[340px] flex-col justify-between gap-12 rounded p-9", tone.card)}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.16em] opacity-85">
        {card.label}
      </span>
      <div className="flex flex-col gap-3">
        <span className="font-display text-[28px] font-semibold leading-[1.12]">{card.title}</span>
        <span className={cx("text-base leading-relaxed", tone.text)}>{card.teaser}</span>
        <span className="text-[15px] font-semibold">{card.cta}</span>
      </div>
    </Link>
  );
}
