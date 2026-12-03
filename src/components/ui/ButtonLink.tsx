import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "gold" | "ghost" | "light";
  external?: boolean;
  icon?: React.ReactNode;
  className?: string;
};

const styles = {
  primary: "bg-royal text-white hover:bg-royal-900",
  gold: "bg-gold text-ink hover:bg-white",
  ghost: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-white",
  light: "border border-white/35 text-white hover:bg-white/10",
};

export function ButtonLink({ href, children, variant = "primary", external, icon, className = "" }: Props) {
  const cls = `group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-bold transition-all duration-300 active:scale-[0.98] ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      <span className="grid size-6 place-items-center rounded-full bg-current/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
        {icon ?? <ArrowUpRight className="size-4" />}
      </span>
    </>
  );
  const isPlain = external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  if (isPlain) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
