"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import type { Slide } from "@/lib/data";

/* Swipeable carousel: scroll-snap on touch, arrows and dots on desktop. Slides are 4:5. */
export default function Carousel({
  slides,
  label,
  sizes = "352px",
  labels = { previous: "Previous slide", next: "Next slide", of: "of", goTo: "Go to slide" },
}: {
  slides: Slide[];
  label: string;
  sizes?: string;
  labels?: { previous: string; next: string; of: string; goTo: string };
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-3" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="group relative">
        <div
          ref={track}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-[14px] bg-white shadow-[0_18px_36px_rgba(27,31,42,0.18)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              className="relative w-full flex-none snap-start"
              aria-roledescription="slide"
              aria-label={`${i + 1} ${labels.of} ${slides.length}`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={660}
                height={825}
                sizes={sizes}
                className="block h-auto w-full"
              />
            </div>
          ))}
        </div>
        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-[rgba(27,31,42,0.72)] px-2.5 py-1 text-xs font-semibold text-white">
          {index + 1}/{slides.length}
        </span>
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label={labels.previous}
          className="absolute left-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-ink shadow transition-opacity disabled:opacity-0"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === slides.length - 1}
          aria-label={labels.next}
          className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-ink shadow transition-opacity disabled:opacity-0"
        >
          ›
        </button>
      </div>
      <div className="flex justify-center gap-1.5">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`${labels.goTo} ${i + 1}`}
            className={cx(
              "size-2 rounded-full transition-colors",
              i === index ? "bg-coral-dark" : "bg-[#cfc5b3]",
            )}
          />
        ))}
      </div>
    </div>
  );
}
