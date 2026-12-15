import clsx from "clsx";
import Image from "next/image";

const lignes = Array.from({ length: 6 }, (_, i) => {
  const t = i - 2.5;
  return { x1: 60 + t * 3.2, x2: 60 + t * 8.4, w: 1.05 + (5 - i) * 0.16 };
});

/** Emblème « La Rosace » : rosace / pavillon + six cordes. */
export function Embleme({
  className,
  anneau = "var(--color-laiton)",
  cordes = "currentColor",
  id = "e",
}: {
  className?: string;
  anneau?: string;
  cordes?: string;
  id?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <mask id={`m-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
          <rect width="120" height="120" fill="#fff" />
          {lignes.map((l, i) => (
            <line key={i} x1={l.x1} y1={14} x2={l.x2} y2={106} stroke="#000" strokeWidth={4} strokeLinecap="round" />
          ))}
        </mask>
      </defs>
      <g mask={`url(#m-${id})`}>
        <circle cx="60" cy="63" r="33" fill="none" stroke={anneau} strokeWidth="7.5" />
        <circle cx="60" cy="63" r="24" fill="none" stroke={anneau} strokeWidth="1.2" />
      </g>
      <rect x="49" y="11" width="22" height="3.4" rx="1.7" fill={cordes} />
      <rect x="35" y="105" width="50" height="4.4" rx="2.2" fill={cordes} />
      {lignes.map((l, i) => (
        <line key={i} className="corde-logo" x1={l.x1} y1={14} x2={l.x2} y2={106} stroke={cordes} strokeWidth={l.w} strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function Logo({ className, clair = false, baseline = true }: { className?: string; clair?: boolean; baseline?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <Image src="/brand/jiphi-music.jpeg" alt="" width={56} height={56} className="h-11 w-11 shrink-0 rounded-full object-cover" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.7rem] tracking-tight">
          Jiphi <em className={clair ? "text-laiton-fonce" : "text-laiton"}>Music</em>
        </span>
        {baseline && <span className="kicker mt-1 !text-[0.52rem] opacity-70">Son · Talent · Passion</span>}
      </span>
    </span>
  );
}
