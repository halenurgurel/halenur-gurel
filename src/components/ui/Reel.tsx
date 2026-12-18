"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import PhoneFrame from "./PhoneFrame";

export type ReelIg = {
  account: string;
  avatar: string;
  verified: boolean;
  follow: boolean;
  caption: string;
  music: string;
  /* likes, comments, reposts, shares, saves; "" hides a number, as on Instagram. */
  counts: string[];
};

export type ReelLabels = {
  follow: string;
  addComment: string;
  play: string;
  pause: string;
  soundOn: string;
  soundOff: string;
};

const PLAY_EVENT = "reel:play";

/* A Reel shown like the Instagram app inside an iPhone frame.
   Tap the video to play or pause it. While it is paused, a play button and a sound button show
   in the middle, as on Instagram. It plays with sound; the sound button mutes it.
   Only one Reel plays at a time. */
export default function Reel({
  src,
  poster,
  label,
  ig,
  labels,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  ig?: ReelIg;
  labels: ReelLabels;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      const v = ref.current;
      if (v && (e as CustomEvent).detail !== v && !v.paused) v.pause();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(PLAY_EVENT, onOtherPlay);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: v }));
      v.play().catch(() => {
        /* Browser refused sound without a tap: try again muted. */
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    } else {
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const counts = ig?.counts ?? [];
  const textLines = ig ? [ig.music && `♫ ${ig.music}`, ig.caption].filter(Boolean) : [];

  return (
    <PhoneFrame className={className}>
      <div className="absolute inset-0 text-white [container-type:inline-size]">
        <div className="absolute inset-0 font-sans text-[3.9cqw] leading-tight">
          <video
            ref={ref}
            src={poster ? src : `${src}#t=0.1`}
            poster={poster || undefined}
            aria-label={label}
            loop
            playsInline
            preload={poster ? "none" : "metadata"}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-x-0 top-0 block h-[90%] w-full bg-black object-cover"
          />

          {/* Tap anywhere on the video to play or pause. */}
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? labels.pause : labels.play}
            className="absolute inset-x-0 top-0 h-[90%] w-full cursor-pointer"
          />

          {/* Status bar and top icons */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[4.5cqw] flex items-center justify-between pl-[11cqw] pr-[8.5cqw] drop-shadow-[0_0_2px_rgba(0,0,0,0.4)]">
            <span className="text-[1.15em] font-semibold">9:41</span>
            <span className="flex items-center gap-[1.3cqw]">
              <svg className="h-[3.8cqw] w-[5.8cqw]" viewBox="0 0 18 12" fill="#fff">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="5" y="5" width="3" height="7" rx="1" />
                <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg className="h-[3.8cqw] w-[7.7cqw]" viewBox="0 0 26 12">
                <rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="#fff" strokeOpacity="0.6" />
                <rect x="2" y="2" width="15" height="8" rx="2" fill="#fff" />
                <rect x="23.5" y="4" width="2" height="4" rx="1" fill="#fff" fillOpacity="0.6" />
              </svg>
            </span>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[16.5cqw] flex justify-between px-[5.8cqw] drop-shadow-[0_0_2px_rgba(0,0,0,0.4)]">
            <svg className="size-[6.4cqw]" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 4l-8 8 8 8" />
            </svg>
            <svg className="size-[6.4cqw]" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </div>

          {/* Play and sound buttons: only while paused, as on Instagram. */}
          {!playing && (
            <div className="absolute left-1/2 top-[45%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[4cqw]">
              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? labels.soundOn : labels.soundOff}
                className="flex size-[14cqw] cursor-pointer items-center justify-center rounded-full bg-black/45"
              >
                <svg className="size-[6.4cqw]" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5L6 9H3v6h3l5 4z" fill="#fff" />
                  {muted ? <path d="M22 9l-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
                </svg>
              </button>
              <button
                type="button"
                onClick={toggle}
                aria-label={labels.play}
                className="flex size-[19cqw] cursor-pointer items-center justify-center rounded-full bg-black/45"
              >
                <svg className="ml-[1cqw] size-[7.7cqw]" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                  <path d="M7 4.5v15l13-7.5z" />
                </svg>
              </button>
            </div>
          )}

          {/* Right rail: like, comment, repost, share, save */}
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[12.5%] right-[3.5cqw] flex flex-col items-center gap-[4.5cqw] drop-shadow-[0_0_2px_rgba(0,0,0,0.4)]">
            {railIcons.map((icon, i) => (
              <span key={i} className="flex flex-col items-center gap-[1.2cqw]">
                <svg className="size-[7cqw]" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
                {counts[i] ? <span className="text-[0.9em] font-semibold leading-none">{counts[i]}</span> : null}
              </span>
            ))}
            <svg className="h-[5cqw] w-[6.4cqw]" viewBox="0 0 24 18" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <path d="M4 4h16M4 13h10" />
            </svg>
          </div>

          {/* Account, music and caption */}
          {ig && (
            <div aria-hidden="true" className="pointer-events-none absolute bottom-[12%] left-[5cqw] right-[17cqw] flex flex-col gap-[2cqw] drop-shadow-[0_0_3px_rgba(0,0,0,0.5)]">
              <div className="flex min-w-0 items-center gap-[2.6cqw]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ig.avatar} alt="" className="size-[9cqw] flex-none rounded-full object-cover" />
                <span className="truncate text-[1.08em] font-semibold">{ig.account}</span>
                {ig.verified && (
                  <svg className="size-[4.5cqw] flex-none" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.2 3.2 1.2 3.2-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.3 12 2.1 8.8l3-1.7.9-3.3 3.4.4z" />
                    <path d="M8 12.2l2.7 2.6L16.2 9.4" fill="none" stroke="#1B1F2A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {ig.follow && (
                  <span className="flex-none whitespace-nowrap rounded-[1.2em] border border-white/70 px-[0.7em] py-[0.25em] text-[0.92em] font-semibold">
                    {labels.follow}
                  </span>
                )}
              </div>
              {textLines.map((line) => (
                <p key={line} className={cx("m-0 truncate", line.startsWith("♫") && "text-[0.92em] opacity-85")}>
                  {line}
                </p>
              ))}
            </div>
          )}

          {/* Comment bar */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 box-border h-[10%] bg-black px-[4cqw] pb-[5cqw] pt-[2.6cqw]">
            <div className="flex h-full items-center rounded-full bg-[#1C1C1E] px-[5cqw] text-[#A8A8AD]">{labels.addComment}</div>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

const railIcons = [
  <path key="like" d="M12 21s-7.5-4.6-9.5-9.2C1 8.4 3.2 5 6.6 5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.4 0 5.6 3.4 4.1 6.8C19.5 16.4 12 21 12 21z" />,
  <path key="comment" d="M20.5 12a8.5 8.5 0 1 1-3.2-6.6A8.5 8.5 0 0 1 20.5 12zM20.5 20.5l-2.6-2.6" />,
  <path key="repost" d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4" />,
  <path key="share" d="M22 3L9.5 13.5M22 3l-7 18-5.5-7.5L2 9z" />,
  <path key="save" d="M19 21l-7-5-7 5V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z" />,
];
