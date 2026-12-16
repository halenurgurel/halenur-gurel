import Image from "next/image";
import { cx } from "@/lib/cx";

type Props = {
  src: string;
  alt: string;
  caption: string;
  rotate?: number;
  position?: string;
  size?: "sm" | "lg";
  sizes?: string;
  /* "contain" shows the whole picture (e.g. a certificate) instead of filling the frame. */
  fit?: "cover" | "contain";
  /* Frame shape; square by default. */
  aspect?: string;
};

/* White-framed photo with a handwritten caption. */
export default function Polaroid({
  src,
  alt,
  caption,
  rotate = 0,
  position = "center",
  size = "lg",
  sizes = "300px",
  fit = "cover",
  aspect = "1 / 1",
}: Props) {
  return (
    <div
      className={cx(
        "relative w-full bg-white shadow-[0_10px_24px_rgba(27,31,42,0.18)]",
        size === "lg" ? "px-3 pb-12 pt-3" : "px-3 pb-11 pt-3",
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: aspect }}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className={fit === "contain" ? "object-contain" : "object-cover"}
            style={{ objectPosition: position }}
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-[#ddd5c6] p-2 text-center text-[13px] text-muted">
            {alt}
          </div>
        )}
      </div>
      <span
        className={cx(
          "absolute inset-x-0 text-center font-hand text-ink",
          size === "lg" ? "bottom-2.5 text-[26px]" : "bottom-2 text-2xl",
        )}
      >
        {caption}
      </span>
    </div>
  );
}
