import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import NextCase from "@/components/ui/NextCase";
import Polaroid from "@/components/ui/Polaroid";
import { Container } from "@/components/ui/Section";
import { cx } from "@/lib/cx";
import { fill, getContent, localHref, type Lang } from "@/lib/i18n";
import Rich from "@/components/ui/Rich";


const rotations = [-3, 2, -2, 3, -2, 2, -3];

export default function JourneyPage({ lang }: { lang: Lang }) {
  const { journey, journeyPage, ui } = getContent(lang);
  const href = (path: string) => localHref(lang, path);
  return (
    <main className="overflow-hidden">
      <PageHero lang={lang}
        kicker={journeyPage.kicker}
        title={journeyPage.title}
        intro={journeyPage.intro}
      />

      <section className="bg-sand">
        <Container className="flex flex-col pb-24 pt-10">
          {journey.map((c, i) => (
            <article
              key={c.title}
              className={cx(
                "flex flex-wrap items-center gap-10 border-t border-[#d3c9b8] py-8 md:gap-14",
                i % 2 === 1 && "md:flex-row-reverse",
              )}
            >
              <div
                className={cx(
                  "mx-auto w-full px-4 py-2 md:mx-0",
                  c.image.wide ? "max-w-[420px] flex-[0_1_420px]" : "max-w-[300px] flex-[0_1_300px]",
                )}
              >
                <Polaroid
                  src={c.image.src}
                  alt={c.image.alt}
                  caption={c.period}
                  position={c.image.position}
                  aspect={c.image.wide ? "1000 / 709" : undefined}
                  sizes={c.image.wide ? "420px" : undefined}
                  rotate={rotations[i % rotations.length]}
                />
              </div>
              <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-3.5">
                <span className="font-display text-[15px] font-semibold text-coral-dark">
                  {fill(ui.journey.chapter, String(i + 1).padStart(2, "0"))}
                </span>
                <h2 className="m-0 font-display text-[clamp(28px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.02em]">
                  {c.title}
                </h2>
                <span className="text-[15px] font-semibold text-muted">{c.where}</span>
                <p className="m-0 whitespace-pre-line text-lg leading-[1.7]"><Rich text={c.text} lang={lang} /></p>
                <span className="font-hand text-[26px] text-coral-dark">
                  {ui.journey.gave}
                  {c.gave}
                </span>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <NextCase href={href("/work")} title={ui.journey.nextTitle} label={ui.journey.nextLabel} />
      <Footer lang={lang} />
    </main>
  );
}
