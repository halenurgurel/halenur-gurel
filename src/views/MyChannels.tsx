import Image from "next/image";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import NextCase from "@/components/ui/NextCase";
import Reel from "@/components/ui/Reel";
import SocialLinks from "@/components/ui/SocialLinks";
import { Container, Label, SectionHeading } from "@/components/ui/Section";
import { getContent, localHref, type Lang } from "@/lib/i18n";
import Rich from "@/components/ui/Rich";


export default function MyChannelsPage({ lang }: { lang: Lang }) {
  const { contact, myChannels: mc, workCards, ui } = getContent(lang);
  const href = (path: string) => localHref(lang, path);
  return (
    <main className="overflow-hidden">
      <PageHero lang={lang} kicker={mc.kicker} title={mc.title} intro={mc.intro}>
        <div className="grid grid-cols-2 gap-8 border-t border-[#3a4560] pt-6 sm:grid-cols-3 lg:grid-cols-5">
          {mc.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1.5">
              <span className="font-display text-[clamp(32px,3vw,40px)] font-semibold leading-[1.1]">
                {s.value}
              </span>
              <span className="text-[15px] text-sub">{s.label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Algorithms */}
      <Container className="flex flex-col gap-10 pb-10 pt-24">
        <div className="flex max-w-[760px] flex-col gap-4">
          <SectionHeading title={mc.algorithmsTitle} />
          {mc.algorithmsIntro && <p className="m-0 text-lg leading-relaxed text-muted">{mc.algorithmsIntro}</p>}
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {mc.lessons.map((l, i) => (
            <div key={l.title} className="flex flex-col gap-2.5 border-t-2 border-ink py-7">
              <span className="font-display text-sm font-semibold text-coral-dark">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xl font-semibold">{l.title}</span>
              <span className="text-base leading-relaxed text-muted">{l.text}</span>
            </div>
          ))}
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 rounded-[20px] bg-paper p-7 md:p-9">
              <Label>{mc.hooksTitle}</Label>
              <ul className="m-0 list-none p-0">
                {mc.hooks.map((h) => (
                  <li
                    key={h}
                    className="border-b border-[#e4dccd] py-3 text-[17px] leading-normal last:border-b-0"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[20px] bg-blush p-7 md:p-9">
              <Label className="text-coral-dark">{mc.upToDate.label}</Label>
              <span className="text-[17px] leading-relaxed">{mc.upToDate.text}</span>
              <a
                href={mc.upToDate.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-coral-dark"
              >
                {mc.upToDate.link.label}
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3.5 rounded-[20px] bg-navy p-7 text-cream md:p-9">
            <span className="font-hand text-[32px] leading-none text-gold">{mc.reach.title}</span>
            <span className="text-base leading-relaxed text-sub">{mc.reach.intro}</span>
            <ul className="m-0 list-none p-0">
              {mc.reach.checks.map((c) => (
                <li key={c} className="flex gap-3 border-b border-[#2c3a5c] py-2.5 text-base leading-normal">
                  <span className="font-semibold text-coral">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <span className="text-base leading-relaxed"><Rich text={mc.reach.outro} lang={lang} /></span>
            <div className="flex gap-6 border-t border-[#2c3a5c] pt-4">
              {mc.reach.stats.map((s) => (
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
            <span className="text-[13px] leading-normal text-sub"><Rich text={mc.reach.note} lang={lang} /></span>
          </div>
        </div>
      </Container>

      {/* Profile */}
      <Container className="flex flex-wrap items-center gap-12 pb-10 pt-12">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-5">
          <SectionHeading title={mc.profileTitle} />
          <p className="m-0 max-w-[560px] text-lg leading-[1.7] text-muted"><Rich text={mc.profileText} lang={lang} /></p>
          <SocialLinks
            variant="circle"
            links={[
              { kind: "instagram", href: contact.instagram, label: ui.social.instagram },
              { kind: "tiktok", href: contact.tiktok, label: ui.social.tiktok },
              { kind: "youtube", href: contact.youtube, label: ui.social.youtube },
            ]}
          />
          <div className="mt-2 flex max-w-[560px] flex-wrap items-center justify-between gap-5 rounded-[20px] bg-navy px-8 py-7 text-cream">
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="font-hand text-[26px] leading-none text-gold">{mc.creatorPortfolio.note}</span>
              <span className="font-display text-[22px] font-semibold leading-[1.25]">{mc.creatorPortfolio.title}</span>
            </div>
            <a
              href={contact.creatorSite}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-coral-dark px-6 py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-85"
            >
              {mc.creatorPortfolio.button}
            </a>
          </div>
        </div>
        <a
          href={contact.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={mc.profileImage.alt}
          className="flex w-full max-w-full flex-[0_1_360px] justify-center rounded bg-[#8f3322] p-7"
        >
          <Image
            src={mc.profileImage.src}
            alt={mc.profileImage.alt}
            width={900}
            height={1683}
            sizes="(max-width: 768px) 60vw, 240px"
            className="h-auto max-h-[440px] w-auto md:h-[440px] max-w-full rounded-[22px] border-[5px] border-ink shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
          />
        </a>
      </Container>

      {/* Audiences */}
      <Container className="flex flex-col gap-10 pb-14 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title={mc.audiencesTitle} />
          <p className="m-0 max-w-[560px] text-[17px] leading-[1.7] text-muted"><Rich text={mc.audiencesIntro} lang={lang} /></p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
          {mc.audiences.map((a, i) => (
            <div key={a.title} className="flex flex-col gap-3 rounded bg-paper p-7">
              <span className="font-hand text-[26px] text-coral-dark">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[22px] font-semibold">{a.title}</span>
              <span className="text-base leading-relaxed text-muted">{a.text}</span>
              <ul className="m-0 mt-1 flex list-none flex-col gap-2 p-0">
                {a.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed">
                    <span className="text-coral-dark">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Post breakdowns */}
      <section className="bg-sand">
        <Container className="flex flex-col gap-10 py-24">
          <SectionHeading title={mc.postsTitle} note={mc.postsNote} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-stretch gap-5">
            {mc.posts.map((p) => (
              <article key={p.title} className="flex flex-col gap-5 rounded bg-paper p-6">
                <div className="flex items-start gap-5">
                  <div className="w-[120px] flex-none sm:w-[160px]">
                    <Reel src={p.video.src} poster={p.video.poster} label={p.video.label} ig={p.video.ig} labels={ui.reel} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-4">
                    <h3 className="m-0 font-display text-[21px] font-semibold leading-[1.2]">{p.title}</h3>
                    <div className="grid grid-cols-2 gap-x-3.5 gap-y-3">
                      {p.results.map((r) => (
                        <div key={r.label} className="flex flex-col">
                          <span className="font-display text-[22px] font-semibold leading-[1.2] text-coral-dark">
                            {r.value}
                          </span>
                          <span className="text-xs text-muted">{r.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3.5 border-t border-sand pt-[18px]">
                  {[
                    [ui.madeFor, p.madeFor],
                    [ui.theHook, p.hook],
                    [ui.whyItWorked, p.whyItWorked],
                  ].map(([label, text]) => (
                    <div key={label} className="flex flex-col gap-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {label}
                      </span>
                      <span className="whitespace-pre-line text-[15px] leading-[1.55]">{text}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-current text-sm font-semibold"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <NextCase href={href("/work/brand-content")} title={workCards[1].title} label={ui.next} />
      <Footer lang={lang} />
    </main>
  );
}
