import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", as = "h2", className = "" }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow mb-4 flex items-center gap-3 ${center ? "justify-center" : ""} ${tone === "dark" ? "text-gold" : "text-royal"}`}>
        <span className={`inline-block h-px w-8 ${tone === "dark" ? "bg-gold" : "bg-royal"}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <H className={`display-lg ${tone === "dark" ? "text-white" : "text-ink"}`}>{title}</H>
      {intro && <p className={`mt-6 text-lg leading-relaxed ${tone === "dark" ? "text-white/75" : "text-ink-soft"}`}>{intro}</p>}
    </Reveal>
  );
}

/** Serif italic accent used inside display headings. */
export function Accent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-serif font-normal italic ${className}`}>{children}</span>;
}
