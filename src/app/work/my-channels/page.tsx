import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import NextCase from "@/components/ui/NextCase";
import Polaroid from "@/components/ui/Polaroid";
import { Container, Label, SectionHeading } from "@/components/ui/Section";
import { contact, myChannels as mc } from "@/lib/data";

export const metadata: Metadata = { title: "My own channels case study" };

export default function MyChannelsPage() {
  return (
    <main className="overflow-hidden">
      <PageHero kicker={mc.kicker} title={mc.title} intro={mc.intro}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8 border-t border-[#3a4560] pt-6">
          {mc.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1.5">
              <span className="font-display text-[40px] font-semibold leading-[1.1]">{s.value}</span>
              <span className="text-[15px] text-sub">{s.label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Profile */}
      <Container className="flex flex-wrap items-center gap-12 py-24">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-5">
          <SectionHeading title={mc.profileTitle} />
          <p className="m-0 max-w-[560px] text-lg leading-[1.7] text-muted">{mc.profileText}</p>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start border-b-[1.5px] border-current pb-0.5 text-[15px] font-semibold"
          >
            See it on Instagram ↗
          </a>
        </div>
        <div className="mx-auto flex flex-[0_1_420px] justify-center rounded bg-[#8f3322] p-6 md:p-9">
          <Image
            src="/images/work/instagram-profile.jpg"
            alt="Instagram profile of itshalegurel"
            width={900}
            height={1683}
            sizes="(max-width: 768px) 80vw, 330px"
            className="h-auto max-h-[640px] w-auto max-w-full rounded-[28px] border-[6px] border-ink shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
          />
        </div>
      </Container>

      {mc.audiences.length > 0 && (
        <Container className="flex flex-col gap-10 pb-16">
          <SectionHeading title="Who I make content for" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
            {mc.audiences.map((a, i) => (
              <div key={a.title} className="flex flex-col gap-2.5 rounded bg-paper p-7">
                <span className="font-hand text-[26px] text-coral-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[22px] font-semibold">{a.title}</span>
                <span className="text-base leading-relaxed text-muted">{a.text}</span>
              </div>
            ))}
          </div>
        </Container>
      )}

      {mc.posts.length > 0 && (
        <section className="bg-sand">
          <Container className="flex flex-col gap-6 py-24">
            <SectionHeading title="Post breakdowns" />
            {mc.posts.map((p, i) => (
              <article
                key={p.title}
                className="flex flex-wrap items-center gap-12 border-t border-[#d3c9b8] py-12"
              >
                {p.image && (
                  <div className="mx-auto w-full max-w-[280px] flex-[0_1_280px] p-3 md:mx-0">
                    <Polaroid
                      src={p.image}
                      alt={p.title}
                      caption={`post ${String(i + 1).padStart(2, "0")}`}
                      rotate={i % 2 ? 2 : -2}
                    />
                  </div>
                )}
                <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-display text-[15px] font-semibold text-coral-dark">
                      Post {String(i + 1).padStart(2, "0")} · {p.format}
                    </span>
                    <h3 className="m-0 font-display text-[30px] font-semibold">{p.title}</h3>
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
                    {[
                      { label: "Made for", text: p.madeFor },
                      { label: "The hook", text: p.hook },
                      { label: "Why it worked", text: p.whyItWorked },
                      { label: "How I edited it", text: p.howIEdited },
                    ]
                      .filter((f) => f.text)
                      .map((f) => (
                        <div key={f.label} className="flex flex-col gap-1.5">
                          <Label>{f.label}</Label>
                          <span className="text-base leading-relaxed">{f.text}</span>
                        </div>
                      ))}
                  </div>
                  {p.results.length > 0 && (
                    <div className="flex flex-wrap gap-8 border-t border-[#d3c9b8] pt-[18px]">
                      {p.results.map((r) => (
                        <div key={r.label} className="flex flex-col gap-0.5">
                          <span className="font-display text-[28px] font-semibold text-coral-dark">
                            {r.value}
                          </span>
                          <span className="text-sm text-muted">{r.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </Container>
        </section>
      )}

      {mc.algorithms.length > 0 && (
        <Container className="flex flex-col gap-10 py-24">
          <SectionHeading title="What I've learned about the algorithms" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-8">
            {mc.algorithms.map((a) => (
              <div key={a.platform} className="flex flex-col gap-2.5 border-t-2 border-ink py-7">
                <span className="font-display text-xl font-semibold">{a.platform}</span>
                <span className="text-base leading-relaxed text-muted">{a.text}</span>
              </div>
            ))}
          </div>
        </Container>
      )}

      <NextCase href="/work/customer-relations" title="Turning complaints into loyal followers" />
      <Footer />
    </main>
  );
}
