import Image from "next/image";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CaseFacts from "@/components/ui/CaseFacts";
import FormatBlock, { MediaItem } from "@/components/ui/FormatBlock";
import NextCase from "@/components/ui/NextCase";
import Reel from "@/components/ui/Reel";
import StatBand from "@/components/ui/StatBand";
import { Container } from "@/components/ui/Section";
import { getContent, localHref, type Lang } from "@/lib/i18n";
import Rich from "@/components/ui/Rich";


function Post({ post }: { post: { src: string; alt: string; caption: string } }) {
  return (
    <MediaItem width={220} caption={post.caption}>
      <Image
        src={post.src}
        alt={post.alt}
        width={460}
        height={610}
        sizes="220px"
        className="block h-auto w-full rounded-[14px] shadow-[0_18px_36px_rgba(27,31,42,0.18)]"
      />
    </MediaItem>
  );
}

export default function CustomerRelationsPage({ lang }: { lang: Lang }) {
  const { customerRelations: cr, ui } = getContent(lang);
  const href = (path: string) => localHref(lang, path);
  return (
    <main className="overflow-hidden">
      {/* Hero with the HQ photo */}
      <section className="bg-navy text-cream">
        <Header lang={lang} />
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[22px] px-5 pb-[88px] pt-12 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-12">
            <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-[22px]">
              <span className="font-hand text-[30px] text-gold">{cr.kicker}</span>
              <h1 className="title-xl m-0 max-w-[1000px]">{cr.title}</h1>
              <p className="m-0 max-w-[640px] text-[19px] leading-[1.65] text-sub"><Rich text={cr.intro} lang={lang} /></p>
            </div>
            <div className="relative mx-auto flex-none rotate-2 bg-paper px-3 pb-11 pt-3 shadow-[0_24px_48px_rgba(0,0,0,0.35)] md:mx-0">
              <Image
                src={cr.photo.src}
                alt={cr.photo.alt}
                width={270}
                height={360}
                sizes="270px"
                className="block h-[360px] w-[270px] object-cover"
              />
              <span className="absolute inset-x-0 bottom-2 text-center font-hand text-2xl text-ink">
                {cr.photo.caption}
              </span>
            </div>
          </div>
          <CaseFacts facts={cr.facts} />
        </div>
      </section>

      <Container className="flex flex-col pb-10 pt-[88px]">
        {/* What we did */}
        <div className="flex flex-wrap items-start gap-12 pb-16">
          <h2 className="m-0 flex-[1_1_280px] font-display text-[clamp(34px,3.6vw,44px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            {cr.didTitle}
          </h2>
          <ul className="m-0 flex min-w-0 flex-[999_1_560px] list-none flex-col gap-3 p-0">
            {cr.did.map((d) => (
              <li key={d} className="flex gap-3 text-base leading-relaxed">
                <span className="mt-2.5 size-1.5 flex-none rounded-full bg-coral-dark" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Two things we're proud of */}
        <div className="border-t border-[#d3c9b8] pt-16">
          <h2 className="m-0 font-display text-[clamp(34px,3.6vw,44px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            {cr.proudTitle}
          </h2>
        </div>

        <FormatBlock id="trends" first kicker={cr.trends.kicker} title={cr.trends.title} columns={cr.trends.columns}>
          <div className="flex flex-wrap items-start gap-6">
            <MediaItem width={200} caption={cr.trends.reel.caption}>
              <Reel src={cr.trends.reel.src} poster={cr.trends.reel.poster} label={cr.trends.reel.label} ig={cr.trends.reel.ig} labels={ui.reel} />
            </MediaItem>
            {cr.trends.posts.map((p) => (
              <Post key={p.src} post={p} />
            ))}
          </div>
        </FormatBlock>

        <FormatBlock
          id="earthquake"
          kicker={cr.earthquake.kicker}
          title={cr.earthquake.title}
          columns={cr.earthquake.columns}
        >
          <div className="flex flex-wrap items-start gap-6">
            {cr.earthquake.posts.map((p) => (
              <Post key={p.src} post={p} />
            ))}
          </div>
        </FormatBlock>
      </Container>

      <StatBand stats={cr.results} size="md" note={cr.resultsNote} />

      <NextCase href={href("/work")} title={ui.allWork} label={ui.backTo} />
      <Footer lang={lang} />
    </main>
  );
}
