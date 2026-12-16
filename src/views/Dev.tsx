import Image from "next/image";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Section";
import { getContent, type Lang } from "@/lib/i18n";


export default function DevPage({ lang }: { lang: Lang }) {
  const { contact, devPage, projects, ui } = getContent(lang);
  return (
    <main className="overflow-hidden">
      <PageHero lang={lang} kicker={devPage.kicker} title={devPage.title} intro={devPage.intro}>
        <div>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border-[1.5px] border-cream px-[30px] py-[18px] text-[15px] font-semibold"
          >
            {ui.github}
          </a>
        </div>
      </PageHero>

      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4 pb-28 pt-24">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded bg-paper">
            <div className="relative aspect-[4/3] w-full bg-[#ddd5c6]">
              <Image
                src={p.image}
                alt={`${p.title} ${ui.screenshot}`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-1.5 p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {p.role} · {p.period}
              </span>
              <h2 className="m-0 font-display text-[22px] font-semibold">{p.title}</h2>
              <span className="text-[15px] text-muted">{p.summary}</span>
              <span className="mt-1.5 flex gap-4 text-sm font-semibold">
                <a href={p.live} target="_blank" rel="noopener noreferrer">
                  {ui.live}
                </a>
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  {ui.github}
                </a>
              </span>
            </div>
          </article>
        ))}
      </Container>

      <Footer lang={lang} />
    </main>
  );
}
