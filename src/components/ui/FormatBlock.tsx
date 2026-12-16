import { cx } from "@/lib/cx";

/* One format inside a case study: kicker, title, short "why / how" columns, then media. */
export default function FormatBlock({
  id,
  kicker,
  title,
  columns,
  first = false,
  children,
}: {
  id?: string;
  kicker: string;
  title: string;
  columns: { label: string; text: string }[];
  first?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className={cx(
        "flex scroll-mt-8 flex-col gap-7",
        first ? "pb-14 pt-10" : "border-t border-[#d3c9b8] py-14",
      )}
    >
      <div className="flex flex-col gap-2">
        <span className="font-display text-[15px] font-semibold text-coral-dark">{kicker}</span>
        <h3 className="m-0 font-display text-[clamp(28px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.02em]">
          {title}
        </h3>
      </div>
      <div
        className={cx(
          "grid gap-7",
          columns.length > 2 ? "md:grid-cols-3" : "max-w-[980px] md:grid-cols-2",
        )}
      >
        {columns.map((c) => (
          <div key={c.label} className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              {c.label}
            </span>
            <span className="text-base leading-[1.65]">{c.text}</span>
          </div>
        ))}
      </div>
      {children}
    </article>
  );
}

/* A piece of media with a handwritten tag above and a caption below. */
export function MediaItem({
  tag,
  caption,
  width,
  children,
}: {
  tag?: string;
  caption?: string;
  width: number;
  children: React.ReactNode;
}) {
  return (
    <figure className="m-0 flex w-full flex-none flex-col gap-2.5" style={{ maxWidth: width }}>
      {tag && <span className="font-hand text-[26px] leading-none text-coral-dark">{tag}</span>}
      {children}
      {caption && (
        <figcaption className="text-[13px] leading-normal text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}
