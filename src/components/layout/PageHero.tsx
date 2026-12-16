import type { Lang } from "@/lib/i18n";
import Header from "./Header";

type Props = {
  kicker: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
  lang?: Lang;
};

/* Navy hero used at the top of every inner page. */
export default function PageHero({ kicker, title, intro, children, lang = "en" }: Props) {
  return (
    <section className="bg-navy text-cream">
      <Header lang={lang} />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[22px] px-5 pb-[88px] pt-12 sm:px-8">
        <span className="font-hand text-[30px] text-gold">{kicker}</span>
        <h1 className="title-xl m-0 max-w-[1000px]">{title}</h1>
        {intro && (
          <p className="m-0 max-w-[640px] text-[19px] leading-[1.65] text-sub">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
