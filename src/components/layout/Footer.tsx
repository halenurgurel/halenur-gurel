import { getContent, type Lang } from "@/lib/i18n";
import Button from "@/components/ui/Button";

/* Dark footer with the contact call to action. `big` shows the giant name (Home only). */
export default function Footer({ big = false, lang = "en" }: { big?: boolean; lang?: Lang }) {
  const { contact, footer, site } = getContent(lang);
  return (
    <footer id="contact" className="bg-ink text-cream">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-5 pb-10 pt-24 sm:px-8 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="m-0 max-w-[760px] font-display text-[clamp(40px,5vw,72px)] font-semibold leading-[1.02] tracking-[-0.02em]">
            {footer.title}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${contact.email}`} variant="light">
              {footer.emailMe}
            </Button>
            <Button href={contact.linkedin} variant="outline-light" external>
              LinkedIn
            </Button>
            <Button href={contact.instagram} variant="outline-light" external>
              Instagram
            </Button>
            <Button href={contact.github} variant="outline-light" external>
              GitHub
            </Button>
          </div>
        </div>

        {big && (
          <div
            aria-hidden
            className="overflow-hidden whitespace-nowrap font-display text-[clamp(28px,7.4vw,108px)] font-semibold leading-[0.9] tracking-[0.06em] text-ink-line"
          >
            {site.shortName}
          </div>
        )}

        <div className="flex flex-wrap justify-between gap-3 border-t border-ink-line pt-5 text-sm text-[#a9b0c0]">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  );
}
