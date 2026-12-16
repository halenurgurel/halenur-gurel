import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Container, Pill, SectionHeading } from "@/components/ui/Section";
import { getContent, type Lang } from "@/lib/i18n";
import Button from "@/components/ui/Button";


export default function ExperiencePage({ lang }: { lang: Lang }) {
  const { certificates, education, experience, experiencePage, languages, site, ui } = getContent(lang);
  return (
    <main className="overflow-hidden">
      <PageHero lang={lang}
        kicker={experiencePage.kicker}
        title={experiencePage.title}
        intro={experiencePage.intro}
      >
        {site.cvUrl && (
          <div>
            <Button href={site.cvUrl} variant="outline-light">
              {ui.downloadCv}
            </Button>
          </div>
        )}
      </PageHero>

      <Container className="flex flex-col gap-6 pb-14 pt-24">
        <SectionHeading title={ui.roles} />
        <div className="flex flex-col">
          {experience.map((r) => (
            <article
              key={`${r.role}-${r.company}`}
              className="flex flex-wrap gap-6 border-t border-[#d3c9b8] py-11 md:gap-10"
            >
              <div className="flex flex-[1_1_260px] flex-col gap-2">
                <span className="font-display text-[15px] font-semibold text-coral-dark">
                  {r.period}
                </span>
                <span className="text-sm text-muted">{r.location}</span>
                <span className="mt-1.5 self-start rounded-full bg-paper px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em]">
                  {r.tag}
                </span>
              </div>
              <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 font-display text-[clamp(24px,2.4vw,28px)] font-semibold">
                    {r.role}
                  </h3>
                  <span className="text-[17px] font-medium text-muted">{r.company}</span>
                </div>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-base leading-relaxed">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral-dark" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <Container className="flex flex-col gap-10 pb-14 pt-14">
        <SectionHeading title={ui.education} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
          {education.map((e) => (
            <div key={e.degree} className="flex flex-col gap-2 rounded bg-paper p-7">
              <span className="font-display text-[15px] font-semibold text-coral-dark">
                {e.period}
              </span>
              <span className="font-display text-[22px] font-semibold leading-tight">
                {e.degree}
              </span>
              <span className="text-[15px] text-muted">{e.school}</span>
            </div>
          ))}
        </div>
      </Container>

      <Container className="flex flex-wrap gap-12 pb-28 pt-10">
        <div className="flex flex-[999_1_560px] flex-col gap-5">
          <h2 className="m-0 font-display text-[28px] font-semibold">{ui.certificates}</h2>
          <div className="flex flex-wrap gap-2.5">
            {certificates.map((c) => (
              <Pill key={c}>{c}</Pill>
            ))}
          </div>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-5">
          <h2 className="m-0 font-display text-[28px] font-semibold">{ui.languages}</h2>
          <div className="flex flex-wrap gap-2.5">
            {languages.map((l) => (
              <Pill key={l}>{l}</Pill>
            ))}
          </div>
        </div>
      </Container>

      <Footer lang={lang} />
    </main>
  );
}
