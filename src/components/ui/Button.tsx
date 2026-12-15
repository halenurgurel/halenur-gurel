import Link from "next/link";
import { cx } from "@/lib/cx";

type Variant = "light" | "outline-light" | "dark" | "outline-dark";

const styles: Record<Variant, string> = {
  light: "bg-cream text-ink",
  "outline-light": "border-[1.5px] border-cream text-cream",
  dark: "bg-ink text-cream",
  "outline-dark": "border-[1.5px] border-ink text-ink",
};

type Props = {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: React.ReactNode;
};

export default function Button({
  href,
  variant = "light",
  external = false,
  children,
}: Props) {
  const className = cx(
    "inline-block rounded-full px-[30px] py-[18px] text-[15px] font-semibold",
    styles[variant],
  );

  if (external || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={className}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
