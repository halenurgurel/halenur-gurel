import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Section";
import { toneStyles } from "@/components/ui/WorkCard";
import { cx } from "@/lib/cx";
import { getContent, type Content, type Lang } from "@/lib/i18n";


function Visual({ visual }: { visual: Content["workCards"][number]["visual"] }) {
  const [first, second] = visual.images;

  if (visual.kind === "phone") {
    return (
      <div
        className="flex w-full max-w-full flex-[0_1_520px] items-center justify-center p-6 md:p-9"
        style={{ background: visual.background }}
      >
        <Image
          src={first.src}
          alt={first.alt}
          width={900}
          height={1683}
          sizes="(max-width: 768px) 80vw, 330px"
          className="h-auto max-h-[600px] w-auto max-w-full rounded-[28px] md:h-[600px] border-[6px] border-ink shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
        />
      </div>
    );
  }

  if (visual.kind === "screens") {
    return (
      <div
        className="flex w-full max-w-full flex-[0_1_520px] flex-col justify-center gap-3.5 p-6 md:p-9"
        style={{ background: visual.background }}
      >
        <div className="relative h-[220px] w-full overflow-hidden rounded-lg shadow-[0_16px_32px_rgba(0,0,0,0.18)] md:h-[300px]">
          <Image src={first.src} alt={first.alt} fill sizes="(max-width: 768px) 90vw, 450px" className="object-cover object-top" />
        </div>
        {second && (
          <div className="relative -mt-14 h-[150px] w-[78%] self-end overflow-hidden rounded-lg shadow-[0_16px_32px_rgba(0,0,0,0.22)] md:h-[190px]">
            <Image src={second.src} alt={second.alt} fill sizes="(max-width: 768px) 70vw, 350px" className="object-cover object-top" />
          </div>
        )}
      </div>
    );
  }

  if (visual.kind === "photo") {
    return (
      <div
        className="flex w-full max-w-full flex-[0_1_520px] items-center justify-center p-6 md:p-9"
        style={{ background: visual.background }}
      >
        <div className="-rotate-[1.5deg] border-[10px] border-b-[36px] border-paper shadow-[0_24px_48px_rgba(0,0,0,0.35)]">
          <Image
            src={first.src}
            alt={first.alt}
            width={934}
            height={1400}
            sizes="(max-width: 768px) 70vw, 380px"
            className="block h-auto max-h-[560px] w-auto max-w-full md:h-[560px]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-[280px] w-full max-w-full flex-[0_1_520px]"
      style={{ background: visual.background }}
    >
      <Image src={first.src} alt={first.alt} fill sizes="(max-width: 768px) 100vw, 520px" className="object-contain" />
    </div>
  );
}

export default function WorkPage({ lang }: { lang: Lang }) {
  const { workCards, workPage } = getContent(lang);
  return (
    <main className="overflow-hidden">
      <PageHero lang={lang} kicker={workPage.kicker} title={workPage.title} />

      <Container className="flex flex-col gap-4 pb-28 pt-[72px]">
        {workCards.map((c) => {
          const tone = toneStyles[c.tone];
          return (
            <Link
              key={c.href}
              href={c.href}
              className={cx("flex min-h-[360px] flex-wrap overflow-hidden rounded", tone.card)}
            >
              <div className="flex flex-[1_1_520px] flex-col justify-start gap-6 p-8 md:p-11">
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
                  <span className="text-[15px] font-semibold">{c.cta}</span>
                </div>
              </div>
              <Visual visual={c.visual} />
            </Link>
          );
        })}
      </Container>

      <Footer lang={lang} />
    </main>
  );
}
