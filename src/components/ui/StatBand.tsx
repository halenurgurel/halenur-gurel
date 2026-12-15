/* Dark coral band with big numbers. */
export default function StatBand({
  stats,
  size = "lg",
  note,
}: {
  stats: { value: string; label: string }[];
  size?: "lg" | "md";
  note?: string;
}) {
  return (
    <section className="bg-coral-dark text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-10 px-5 py-[72px] sm:px-8 md:py-20">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-2.5 py-2">
            <span
              className={
                size === "lg"
                  ? "font-display text-[56px] font-semibold leading-none tracking-[-0.02em] md:text-[64px]"
                  : "font-display text-[48px] font-semibold leading-none md:text-[56px]"
              }
            >
              {s.value}
            </span>
            <span className="text-[15px] leading-normal text-[#f6e3dc]">
              {s.label}
            </span>
          </div>
        ))}
        {note && (
          <p className="col-span-full m-0 text-[15px] text-[#f6e3dc]">{note}</p>
        )}
      </div>
    </section>
  );
}
