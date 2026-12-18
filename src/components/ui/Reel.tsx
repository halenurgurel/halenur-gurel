import { cx } from "@/lib/cx";
import PhoneFrame from "./PhoneFrame";

/* Vertical video shown inside an iPhone frame. With a poster it loads only when played;
   without one it loads the first frame so the screen isn't blank. */
export default function Reel({
  src,
  poster,
  label,
  fit = "cover",
  className,
}: {
  src: string;
  poster: string;
  label: string;
  fit?: "cover" | "contain";
  className?: string;
}) {
  return (
    <PhoneFrame className={className}>
      <video
        src={poster ? src : `${src}#t=0.1`}
        poster={poster || undefined}
        aria-label={label}
        controls
        playsInline
        preload={poster ? "none" : "metadata"}
        className={cx("block h-full w-full", fit === "cover" ? "object-cover" : "object-contain")}
      />
    </PhoneFrame>
  );
}
