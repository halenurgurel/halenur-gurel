import Link from "next/link";
import { caseStudies, type Tone } from "@/lib/data";
import { cx } from "@/lib/cx";

export const toneStyles: Record<Tone, { card: string; text: string }> = {
  coral: { card: "bg-coral-dark text-white", text: "text-blush" },
  navy: { card: "bg-navy text-white", text: "text-sub" },
  paper: { card: "bg-paper text-ink", text: "text-muted" },
};

/* Compact case study card used on Home. */
export default function WorkCard({
  study,
}: {
  study: (typeof caseStudies)[number];
}) {
  const tone = toneStyles[study.tone];
  return (
    <Link
      href={`/work/${study.slug}`}
      className={cx(
        "flex min-h-[340px] flex-col justify-between gap-12 rounded p-9",
        tone.card,
      )}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.16em] opacity-85">
        {study.label}
      </span>
      <div className="flex flex-col gap-3">
        <span className="font-display text-[30px] font-semibold leading-[1.1]">
          {study.title}
        </span>
        <span className={cx("text-base leading-relaxed", tone.text)}>
          {study.teaser}
        </span>
        <span className="text-[15px] font-semibold">Read the case →</span>
      </div>
    </Link>
  );
}
