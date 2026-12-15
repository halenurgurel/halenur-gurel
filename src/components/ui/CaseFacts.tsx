/* Row of facts under a case study title (Role, Where, When...). */
export default function CaseFacts({
  facts,
}: {
  facts: { label: string; value: string }[];
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 border-t border-[#3a4560] pt-6">
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            {f.label}
          </span>
          <span className="text-[17px]">{f.value}</span>
        </div>
      ))}
    </div>
  );
}
