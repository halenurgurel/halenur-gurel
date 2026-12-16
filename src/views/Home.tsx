import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Polaroid from "@/components/ui/Polaroid";
import StatBand from "@/components/ui/StatBand";
import { Container, Pill } from "@/components/ui/Section";
import WorkCard from "@/components/ui/WorkCard";
import { getContent, localHref, type Lang } from "@/lib/i18n";

const tilt = [
  { rotate: -3, mt: "md:mt-0" },
  { rotate: 2, mt: "md:mt-10" },
  { rotate: -2, mt: "md:mt-2" },
  { rotate: 3, mt: "md:mt-12" },
  { rotate: -2, mt: "md:mt-1" },
  { rotate: 2, mt: "md:mt-9" },
  { rotate: -3, mt: "md:mt-3" },
];

export default function Home({ lang }: { lang: Lang }) {
  const { contact, home, journey, learning, site, workCards, ui } = getContent(lang);
  const href = (path: string) => localHref(lang, path);
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="bg-navy text-cream">
        <Header lang={lang} />
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-5 pb-24 pt-10 sm:px-8">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            <span className="font-hand text-[34px] text-gold">{home.hello}</span>
            <h1 className="m-0 font-display text-[clamp(44px,6.6vw,96px)] font-semibold leading-none tracking-[-0.02em]">
              {home.title}
            </h1>
            <p className="m-0 max-w-[580px] text-[19px] leading-[1.65] text-sub">
              {home.intro}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={href("/work")}>{ui.home.seeMyWork}</Button>
              {site.cvUrl && (
                <Button href={site.cvUrl} variant="outline-light">
                  {ui.home.downloadCv}
                </Button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2.5 text-[15px]">
              <span className="font-hand text-2xl text-gold">{home.sayHi}</span>
              <a href={`mailto:${contact.email}`} className="border-b border-current font-semibold">
                {ui.home.email}
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-current font-semibold"
              >
                {ui.home.linkedin}
              </a>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-current font-semibold"
              >
                {ui.home.instagram}
              </a>
            </div>
          </div>
          <div className="relative flex-[1_1_300px] max-w-[440px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[220px_220px_24px_24px]">
              <Image
                src={home.photo.src}
                alt={home.photo.alt}
                fill
                preload
                sizes="(max-width: 768px) 90vw, 440px"
                className="object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What I bring */}
      <Container className="flex flex-col gap-12 pb-24 pt-24 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 max-w-[720px] font-display text-[clamp(36px,4.2vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            {home.pillarsTitle}
          </h2>
          <Link href={href("/skills")} className="max-w-[320px] font-hand text-[28px] text-coral-dark">
            {home.pillarsNote}
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4">
          {home.pillars.map((p, i) => (
            <Link
              key={p.title}
              href={p.href}
              className="flex flex-col gap-3.5 rounded bg-paper px-7 py-8 shadow-[0_1px_0_rgba(35,28,23,0.08)]"
            >
              <span className="font-hand text-[26px] text-coral-dark">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-2xl font-semibold leading-[1.15]">
                {p.title}
              </span>
              <span className="text-base leading-relaxed text-muted">{p.text}</span>
            </Link>
          ))}
        </div>
      </Container>

      <StatBand stats={home.stats} />

      {/* Journey preview */}
      <section id="journey" className="bg-sand">
        <Container className="flex flex-col gap-14 pb-28 pt-24 md:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 className="m-0 font-display text-[clamp(36px,4.2vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]">
              {home.journeyTitle}
            </h2>
            <p className="m-0 max-w-[520px] text-lg leading-[1.65] text-muted">
              {home.journeyIntro}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-10 xl:justify-between">
            {journey.map((c, i) => (
              <Link
                key={c.title}
                href={href("/journey")}
                className={`flex w-[156px] flex-col gap-3.5 ${tilt[i % tilt.length].mt}`}
                style={{ transform: `rotate(${tilt[i % tilt.length].rotate}deg)` }}
              >
                <Polaroid
                  src={c.image.src}
                  alt={c.image.alt}
                  caption={c.short}
                  position={c.image.position}
                  size="sm"
                  sizes="160px"
                />
                <span className="text-center text-[15px] leading-normal">
                  {c.summary}
                </span>
              </Link>
            ))}
          </div>
          <Link
            href={href("/journey")}
            className="self-start border-b-[1.5px] border-current pb-0.5 text-[15px] font-semibold"
          >
            {ui.home.readJourney}
          </Link>
        </Container>
      </section>

      {/* Selected work */}
      <Container className="flex flex-col gap-10 pb-[72px] pt-24 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="m-0 font-display text-[clamp(36px,4.2vw,60px)] font-semibold tracking-[-0.02em]">
            {home.workTitle}
          </h2>
          <Link
            href={href("/work")}
            className="border-b-[1.5px] border-current pb-0.5 text-[15px] font-semibold"
          >
            {ui.home.allWork}
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
          {workCards.map((c) => (
            <WorkCard key={c.href} card={c} />
          ))}
        </div>
      </Container>

      {/* Always learning */}
      <Container className="flex flex-wrap items-start gap-12 pb-28 pt-10">
        <div className="flex flex-[1_1_280px] flex-col gap-2.5">
          <h2 className="m-0 font-display text-4xl font-semibold tracking-[-0.02em]">
            {ui.home.learningTitle}
          </h2>
          <span className="font-hand text-[26px] text-coral-dark">
            {ui.home.learningNote}
          </span>
        </div>
        <div className="flex flex-[999_1_560px] flex-wrap gap-2.5">
          {learning.map((l) => (
            <Pill key={l}>{l}</Pill>
          ))}
        </div>
      </Container>

      <Footer lang={lang} big />
    </main>
  );
}
