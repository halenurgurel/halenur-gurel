import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Container, SectionHeading } from "@/components/ui/Section";
import { toneStyles } from "@/components/ui/WorkCard";
import { cx } from "@/lib/cx";
import { brandContent, caseStudies, workPage } from "@/lib/data";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <main className="overflow-hidden">
      <PageHero kicker={workPage.kicker} title={workPage.title} intro={workPage.intro} />

      <Container className="flex flex-col gap-4 pb-12 pt-[72px]">
        {caseStudies.map((c) => {
          const tone = toneStyles[c.tone];
          return (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className={cx("flex min-h-[360px] flex-wrap overflow-hidden rounded", tone.card)}
            >
              <div className="flex flex-[1_1_520px] flex-col justify-between gap-10 p-8 md:p-11">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] opacity-85">
                  {c.longLabel}
                </span>
                <div className="flex flex-col gap-3.5">
                  <span className="font-display text-[clamp(30px,3vw,42px)] font-semibold leading-[1.08]">
                    {c.title}
                  </span>
                  <span className={cx("max-w-[560px] text-[17px] leading-relaxed", tone.text)}>
                    {c.description}
                  </span>
                  <span className="text-[15px] font-semibold">Read the case →</span>
                </div>
              </div>

              {c.image.kind === "phone" ? (
                <div
                  className="flex w-full max-w-full flex-[0_1_520px] items-center justify-center p-6 md:p-9"
                  style={{ background: c.image.background }}
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    width={900}
                    height={1683}
                    sizes="(max-width: 768px) 80vw, 330px"
                    className="h-auto max-h-[600px] w-auto max-w-full rounded-[28px] border-[6px] border-ink shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
                  />
                </div>
              ) : (
                <div
                  className="relative min-h-[280px] w-full max-w-full flex-[0_1_520px]"
                  style={{ background: c.image.background }}
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-contain"
                  />
                </div>
              )}
            </Link>
          );
        })}
      </Container>

      <Container className="flex flex-col gap-10 pb-28 pt-12">
        <SectionHeading title={workPage.insideTitle} note={workPage.insideNote} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
          {brandContent.blocks.map((b) => (
            <Link
              key={b.id}
              href={`/work/brand-content#${b.id}`}
              className="flex min-h-[150px] flex-col justify-between gap-2.5 rounded bg-paper p-7"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {b.label}
              </span>
              <span className="font-display text-[21px] font-semibold leading-[1.2]">
                {b.title} →
              </span>
            </Link>
          ))}
        </div>
      </Container>

      <Footer />
    </main>
  );
}
