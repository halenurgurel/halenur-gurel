import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CaseFacts from "@/components/ui/CaseFacts";
import CaseSection from "@/components/ui/CaseSection";
import NextCase from "@/components/ui/NextCase";
import { Container } from "@/components/ui/Section";
import StatBand from "@/components/ui/StatBand";
import { customerRelations as cr } from "@/lib/data";

export const metadata: Metadata = { title: "Customer relations case study" };

export default function CustomerRelationsPage() {
  // Sections with empty content in data.ts are skipped, and numbers follow what is shown.
  let n = 0;

  return (
    <main className="overflow-hidden">
      <PageHero kicker={cr.kicker} title={cr.title} intro={cr.intro}>
        <CaseFacts facts={cr.facts} />
      </PageHero>

      <Container className="flex flex-col gap-16 py-24">
        {cr.challenge && (
          <CaseSection number={++n} title="The challenge">
            <p className="m-0">{cr.challenge}</p>
          </CaseSection>
        )}

        <CaseSection number={++n} title="How I handled it">
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {cr.handled.map((h) => (
              <li key={h} className="flex gap-3 text-[17px] leading-relaxed">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-coral-dark" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </CaseSection>

        {(cr.proudReply.text || cr.proudReply.images.length > 0) && (
          <CaseSection number={++n} title="A reply I'm proud of">
            {cr.proudReply.text && <p className="m-0">{cr.proudReply.text}</p>}
            {cr.proudReply.images.length > 0 && (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
                {cr.proudReply.images.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={600}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="h-auto w-full rounded"
                  />
                ))}
              </div>
            )}
          </CaseSection>
        )}
      </Container>

      <StatBand stats={cr.results} size="md" />

      {cr.taught && (
        <Container className="py-24">
          <CaseSection number={++n} title="What it taught me">
            <p className="m-0">{cr.taught}</p>
          </CaseSection>
        </Container>
      )}

      <NextCase href="/work/brand-content" title="A podcast, Reels and LinkedIn for a B2B brand" />
      <Footer />
    </main>
  );
}
