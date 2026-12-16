import Link from "next/link";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Container, Pill } from "@/components/ui/Section";
import { getContent, type Lang } from "@/lib/i18n";


export default function SkillsPage({ lang }: { lang: Lang }) {
  const { learning, pillars, skillsPage, ui } = getContent(lang);
  return (
    <main className="overflow-hidden">
      <PageHero lang={lang} kicker={skillsPage.kicker} title={skillsPage.title} intro={skillsPage.intro} />

      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4 pb-14 pt-24">
        {pillars.map((p, i) => (
          <article key={p.title} className="flex flex-col gap-[18px] rounded bg-paper p-8 md:p-9">
            <span className="font-hand text-[28px] text-coral-dark">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="m-0 font-display text-[26px] font-semibold leading-[1.15]">{p.title}</h2>
            <p className="m-0 text-base leading-[1.65] text-muted">{p.long}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full bg-cream px-3 py-2 text-[13px] font-medium">
                  {t}
                </span>
              ))}
            </div>
            <Link href={p.href} className="mt-auto text-[15px] font-semibold">
              {ui.seeInPractice}
            </Link>
          </article>
        ))}
      </Container>

      <Container className="flex flex-wrap items-start gap-12 pb-28 pt-10">
        <div className="flex flex-[1_1_280px] flex-col gap-2.5">
          <h2 className="m-0 font-display text-4xl font-semibold">{ui.home.learningTitle}</h2>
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

      <Footer lang={lang} />
    </main>
  );
}
