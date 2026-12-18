import Image from "next/image";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CaseFacts from "@/components/ui/CaseFacts";
import Carousel from "@/components/ui/Carousel";
import FormatBlock, { MediaItem } from "@/components/ui/FormatBlock";
import NextCase from "@/components/ui/NextCase";
import Reel from "@/components/ui/Reel";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { Container } from "@/components/ui/Section";
import { fill, getContent, localHref, type Lang } from "@/lib/i18n";


export default function BrandContentPage({ lang }: { lang: Lang }) {
  const { brandContent: bc, workCards, ui } = getContent(lang);
  const href = (path: string) => localHref(lang, path);
  const { podcast, marketplaceMonday: mm, bigDealDays: bdd, accelerate, fullService } = bc;

  return (
    <main className="overflow-hidden">
      <PageHero lang={lang} kicker={bc.kicker} title={bc.title} intro={bc.intro}>
        <CaseFacts facts={bc.facts} />
      </PageHero>

      <Container className="pb-24 pt-6">
        {/* 01 Podcast */}
        <FormatBlock id="podcast" first kicker={podcast.kicker} title={podcast.title} columns={podcast.columns}>
          <div className="flex flex-wrap items-start gap-6">
            <MediaItem width={170} caption={podcast.cover.caption}>
              <PhoneFrame>
                <Image
                  src={podcast.cover.src}
                  alt={podcast.cover.alt}
                  width={806}
                  height={1390}
                  sizes="156px"
                  className="block h-full w-full object-cover"
                />
              </PhoneFrame>
            </MediaItem>
            <MediaItem width={170} caption={podcast.reel.caption}>
              <Reel src={podcast.reel.src} poster={podcast.reel.poster} label={podcast.reel.label} ig={podcast.reel.ig} labels={ui.reel} />
            </MediaItem>
            <div className="flex min-w-0 flex-[1_1_280px] flex-col justify-between gap-6 rounded-[18px] bg-navy px-8 py-7 text-cream md:h-[352px]">
              <div className="flex flex-col gap-3">
                <span className="font-hand text-[30px] leading-none text-gold">{podcast.highlight.note}</span>
                <span className="font-display text-2xl font-semibold leading-[1.2]">
                  {podcast.highlight.quote}
                </span>
                <span className="text-[15px] leading-relaxed text-sub">{podcast.highlight.text}</span>
                <div className="flex gap-7 pt-1.5">
                  {podcast.highlight.stats.map((s) => (
                    <div key={s.label} className="flex flex-col gap-0.5">
                      <span
                        className={`font-display text-[28px] font-semibold ${s.highlight ? "text-gold" : "text-cream"}`}
                      >
                        {s.value}
                      </span>
                      <span className="text-[13px] text-sub">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                {podcast.highlight.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </FormatBlock>

        {/* 02 Marketplace Monday */}
        <FormatBlock id="marketplace-monday" kicker={mm.kicker} title={mm.title} columns={mm.columns}>
          <div className="flex flex-wrap items-start gap-6">
            <a
              href={mm.youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 max-w-full flex-[0_1_626px] flex-col gap-2.5"
            >
              <Image
                src={mm.youtube.image.src}
                alt={mm.youtube.image.alt}
                width={680}
                height={376}
                sizes="(max-width: 768px) 100vw, 626px"
                className="block aspect-[626/352] h-auto w-full rounded-[14px] object-cover shadow-[0_18px_36px_rgba(27,31,42,0.18)]"
              />
              <span className="text-[15px] font-semibold">{mm.youtube.label}</span>
            </a>
            <MediaItem width={170} caption={mm.reel.caption}>
              <Reel src={mm.reel.src} poster={mm.reel.poster} label={mm.reel.label} ig={mm.reel.ig} labels={ui.reel} />
            </MediaItem>
            <MediaItem width={282} caption={mm.carousel.caption}>
              <Carousel slides={mm.carousel.slides} label="Marketplace Monday carousel" labels={ui.carousel} sizes="282px" />
            </MediaItem>
          </div>
        </FormatBlock>

        {/* 03 Prime Big Deal Days */}
        <FormatBlock id="big-deal-days" kicker={bdd.kicker} title={bdd.title} columns={bdd.columns}>
          <div className="flex flex-wrap items-start gap-6">
            {bdd.carousels.map((c) => (
              <MediaItem
                key={c.tag}
                width={282}
                tag={c.tag}
                caption={`${c.caption} ${fill(ui.swipe, c.slides.length)}`}
              >
                <Carousel slides={c.slides} label={`Prime Big Deal Days: ${c.tag}`} labels={ui.carousel} sizes="282px" />
              </MediaItem>
            ))}
          </div>
        </FormatBlock>

        {/* 04 Amazon Accelerate */}
        <FormatBlock id="accelerate" kicker={accelerate.kicker} title={accelerate.title} columns={accelerate.columns}>
          <div className="flex flex-wrap items-start gap-6">
            {accelerate.items.map((item) => (
              <MediaItem
                key={item.tag}
                width={item.kind === "image" ? 352 : 170}
                tag={item.tag}
                caption={item.caption}
              >
                {item.kind === "video" ? (
                  <Reel src={item.src} poster={item.poster} label={item.alt} ig={item.ig} labels={ui.reel} />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={804}
                    sizes="352px"
                    className="block aspect-square h-auto w-full rounded-[14px] object-cover shadow-[0_18px_36px_rgba(27,31,42,0.18)]"
                  />
                )}
              </MediaItem>
            ))}
          </div>
        </FormatBlock>

        {/* 05 Full service */}
        <FormatBlock id="full-service" kicker={fullService.kicker} title={fullService.title} columns={fullService.columns}>
          <div className="flex flex-wrap items-start gap-8">
            {fullService.carousels.map((c) => (
              <MediaItem
                key={c.tag}
                width={282}
                tag={c.tag}
                caption={`${c.caption} ${fill(ui.swipe, c.slides.length)}`}
              >
                <Carousel slides={c.slides} label={`${c.tag} full-service carousel`} labels={ui.carousel} sizes="282px" />
              </MediaItem>
            ))}
          </div>
        </FormatBlock>
      </Container>

      <NextCase href={href("/work/customer-relations")} title={workCards[3].title} label={ui.next} />
      <Footer lang={lang} />
    </main>
  );
}
