import { cx } from "@/lib/cx";

/* Vertical (or custom ratio) video with a poster. Loads only when played. */
export default function Reel({
  src,
  poster,
  label,
  ratio = "9 / 16",
  fit = "cover",
  className,
}: {
  src: string;
  poster: string;
  label: string;
  ratio?: string;
  fit?: "cover" | "contain";
  className?: string;
}) {
  return (
    <video
      src={src}
      poster={poster || undefined}
      aria-label={label}
      controls
      playsInline
      preload="none"
      className={cx(
        "block w-full rounded-[14px] bg-ink shadow-[0_18px_36px_rgba(27,31,42,0.18)]",
        fit === "cover" ? "object-cover" : "object-contain",
        className,
      )}
      style={{ aspectRatio: ratio }}
    />
  );
}
