import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CaseFacts from "@/components/ui/CaseFacts";
import NextCase from "@/components/ui/NextCase";
import { Container, Label } from "@/components/ui/Section";
import { brandContent as bc } from "@/lib/data";

export const metadata: Metadata = { title: "Brand content case study" };

export default function BrandContentPage() {
  return (
    <main className="overflow-hidden">
      <PageHero kicker={bc.kicker} title={bc.title} intro={bc.intro}>
        <CaseFacts facts={bc.facts} />
      </PageHero>

      <Container className="flex flex-col pb-16 pt-10">
        {bc.blocks.map((b, i) => {
          const columns = [
            { label: "Why we made it", text: b.why },
            { label: "How I made & edited it", text: b.how },
            { label: "What changed", text: b.changed },
          ].filter((c) => c.text);

          return (
            <article
              key={b.id}
              id={b.id}
              className="flex scroll-mt-8 flex-col gap-7 border-t border-[#d3c9b8] py-14 first:border-t-0"
            >
              <div className="flex flex-col gap-2">
                <span className="font-display text-[15px] font-semibold text-coral-dark">
                  {String(i + 1).padStart(2, "0")} · {b.label}
                </span>
                <h2 className="m-0 font-display text-[clamp(28px,3vw,36px)] font-semibold tracking-[-0.02em]">
                  {b.title}
                </h2>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-7">
                {columns.map((c) => (
                  <div key={c.label} className="flex flex-col gap-2">
                    <Label>{c.label}</Label>
                    <span className="text-base leading-[1.65]">{c.text}</span>
                  </div>
                ))}
              </div>
              {b.images.length > 0 && (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
                  {b.images.map((img) => (
                    <Image
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      width={800}
                      height={800}
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="h-auto w-full rounded"
                    />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </Container>

      <NextCase href="/work/my-channels" title="Growing itshalegurel" />
      <Footer />
    </main>
  );
}
