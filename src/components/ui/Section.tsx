import { cx } from "@/lib/cx";

/* Centered 1280px content column with the site's side padding. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cx("mx-auto max-w-[1280px] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/* Section heading row: big title on the left, optional handwritten note or link on the right. */
export function SectionHeading({
  title,
  note,
  children,
  as: Tag = "h2",
}: {
  title: string;
  note?: string;
  children?: React.ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <Tag className="m-0 max-w-[720px] font-display text-[clamp(34px,3.8vw,52px)] font-semibold leading-[1.05] tracking-[-0.02em]">
        {title}
      </Tag>
      {note && (
        <span className="max-w-[320px] font-hand text-[26px] text-coral-dark">
          {note}
        </span>
      )}
      {children}
    </div>
  );
}

/* Small uppercase label, e.g. "Made for", "Role". */
export function Label({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cx(
        "text-xs font-semibold uppercase tracking-[0.16em]",
        className ?? "text-muted",
      )}
    >
      {children}
    </span>
  );
}

/* Rounded outline pill used for courses and certificates. */
export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-ink px-4 py-2.5 text-sm font-medium">
      {children}
    </span>
  );
}
