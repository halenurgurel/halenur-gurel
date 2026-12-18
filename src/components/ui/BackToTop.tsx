"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";

/* Round coral button in the bottom-right corner that scrolls back to the top.
   It shows once the visitor has scrolled down a bit. */
export default function BackToTop() {
  const tr = usePathname().startsWith("/tr");
  const label = tr ? "Başa dön" : "Back to top";
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cx(
        "fixed bottom-6 right-6 z-50 flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-coral text-cream shadow-[0_10px_24px_rgba(27,31,42,0.25)] transition-all duration-300 hover:bg-coral-dark motion-reduce:transition-none sm:bottom-8 sm:right-8",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
