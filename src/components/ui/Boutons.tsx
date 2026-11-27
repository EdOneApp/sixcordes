import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

type P = { href: string; children: React.ReactNode; variante?: "plein" | "ligne" | "clair"; className?: string; externe?: boolean };

export function Bouton({ href, children, variante = "plein", className, externe }: P) {
  const cls = clsx(
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-500",
    variante === "plein" && "bg-ebene text-velin hover:text-ebene",
    variante === "ligne" && "border border-current hover:text-velin",
    variante === "clair" && "bg-velin text-ebene hover:text-ebene",
    className
  );
  const inner = (
    <>
      <span
        className={clsx(
          "absolute inset-0 -z-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0",
          variante === "ligne" ? "bg-ebene" : "bg-laiton"
        )}
      />
      <span className="relative z-10">{children}</span>
      <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
    </>
  );
  return externe ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
