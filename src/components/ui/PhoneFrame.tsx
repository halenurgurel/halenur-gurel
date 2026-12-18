import { cx } from "@/lib/cx";

const sideButtons = [
  "left-[-3px] top-16 h-5 rounded-l-[2px]",
  "left-[-3px] top-24 h-[38px] rounded-l-[2px]",
  "left-[-3px] top-[142px] h-[38px] rounded-l-[2px]",
  "right-[-3px] top-[110px] h-14 rounded-r-[2px]",
];

/* iPhone-style frame (dark body, Dynamic Island, side buttons) around a 9 / 19.5 screen.
   The child fills the screen; give it `h-full w-full object-cover`. */
export default function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "relative box-border w-full rounded-[34px] bg-ink p-[7px] shadow-[inset_0_0_0_1.5px_#3A4152,0_18px_36px_rgba(27,31,42,0.22)]",
        className,
      )}
    >
      {sideButtons.map((pos) => (
        <span key={pos} aria-hidden="true" className={cx("absolute w-[3px] bg-ink-line", pos)} />
      ))}
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[27px] bg-black">{children}</div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[15px] h-3.5 w-[46px] -translate-x-1/2 rounded-full bg-black"
      />
    </div>
  );
}
