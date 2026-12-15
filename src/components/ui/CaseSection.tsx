/* Case study section: number and heading on the left, content on the right. */
export default function CaseSection({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start gap-6 md:gap-12">
      <div className="flex flex-[1_1_280px] flex-col gap-2.5">
        <span className="font-display text-[15px] font-semibold text-coral-dark">
          {String(number).padStart(2, "0")}
        </span>
        <h2 className="m-0 font-display text-[clamp(28px,3vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em]">
          {title}
        </h2>
      </div>
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5 text-lg leading-[1.7]">
        {children}
      </div>
    </div>
  );
}
