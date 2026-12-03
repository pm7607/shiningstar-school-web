import Image from "next/image";
import Link from "next/link";
import { logo } from "@/data/assets";
import { site } from "@/data/site";

type Props = {
  className?: string;
  /** Rendered height in px. */
  size?: number;
  /** "light" = white wordmark for dark backgrounds; "color" = original logo for light backgrounds. */
  variant?: "color" | "light";
  /** Optional responsive height classes, e.g. "h-14 sm:h-[68px]" (overrides size visually). */
  heightClass?: string;
};

/** The school logo, shown as-is (no plate) at a legible size. */
export function Logo({ className = "", size = 64, variant = "color", heightClass }: Props) {
  const src = variant === "light" ? "/images/logo/logo-light.webp" : logo.src;
  const width = Math.round((size * logo.width) / logo.height);
  return (
    <Link href="/" aria-label={`${site.name} – Home`} className={`inline-flex shrink-0 items-center transition-opacity hover:opacity-90 ${className}`}>
      <Image
        src={src}
        alt={logo.alt}
        width={width}
        height={size}
        priority
        className={`w-auto drop-shadow-[0_2px_10px_rgba(13,27,75,0.18)] ${heightClass ?? ""}`}
        style={heightClass ? undefined : { height: size, width }}
      />
    </Link>
  );
}
