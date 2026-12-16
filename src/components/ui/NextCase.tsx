import Link from "next/link";
import { Container } from "./Section";

/* "Next case" link at the bottom of each case study. */
export default function NextCase({
  href,
  title,
  label = "Next",
}: {
  href: string;
  title: string;
  label?: string;
}) {
  return (
    <section className="border-t border-[#d3c9b8]">
      <Container className="flex flex-col gap-3 py-20">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
        <Link
          href={href}
          className="font-display text-[clamp(30px,3.4vw,46px)] font-semibold tracking-[-0.02em]"
        >
          {title} →
        </Link>
      </Container>
    </section>
  );
}
