import Image from "next/image";

export type Picture = {
  /* Path under /public, e.g. "/images/work/reel.jpg". Leave "" to show a grey placeholder box. */
  src: string;
  alt: string;
  /* CSS aspect ratio of the box, e.g. "1 / 1", "16 / 9", "9 / 16". */
  ratio?: string;
};

/* Shows the picture, or a grey labelled box while `src` is empty. */
export default function PictureSlot({
  picture,
  sizes = "(max-width: 768px) 100vw, 400px",
  fit = "cover",
}: {
  picture: Picture;
  sizes?: string;
  fit?: "cover" | "contain";
}) {
  const ratio = picture.ratio ?? "1 / 1";

  if (!picture.src) {
    return (
      <div
        className="flex w-full items-center justify-center bg-[#ddd5c6] p-2 text-center text-[13px] text-muted"
        style={{ aspectRatio: ratio }}
      >
        {picture.alt}
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden bg-[#ddd5c6]" style={{ aspectRatio: ratio }}>
      <Image
        src={picture.src}
        alt={picture.alt}
        fill
        sizes={sizes}
        className={fit === "cover" ? "object-cover" : "object-contain"}
      />
    </div>
  );
}
