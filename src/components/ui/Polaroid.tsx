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
}: Props) {
  return (
    <div
      className={cx(
        "relative w-full bg-white shadow-[0_10px_24px_rgba(27,31,42,0.18)]",
        size === "lg" ? "px-3 pb-12 pt-3" : "px-3 pb-11 pt-3",
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative aspect-square w-full overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover"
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
