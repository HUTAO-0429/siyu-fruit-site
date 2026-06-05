import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import clsx from "clsx";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  variant?: "primary" | "light" | "outline" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-leaf text-white shadow-soft hover:bg-[#276c43] focus-visible:outline-leaf",
  light:
    "bg-white text-ink shadow-soft hover:bg-[#fff8e8] focus-visible:outline-peel",
  outline:
    "border border-white/65 bg-white/12 text-white backdrop-blur hover:bg-white/20 focus-visible:outline-white",
  ghost:
    "border border-leaf/20 bg-white/72 text-ink hover:border-leaf/40 hover:bg-white focus-visible:outline-leaf"
};

export function ButtonLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        className
      )}
    >
      {Icon ? <Icon aria-hidden className="h-4 w-4 shrink-0" /> : null}
      <span>{children}</span>
    </Link>
  );
}
