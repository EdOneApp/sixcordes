"use client";
import { motion, type HTMLMotionProps } from "framer-motion";

export function Reveal({ delay = 0, y = 28, children, ...rest }: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Titre révélé mot à mot, comme des cordes qu'on pince une à une. */
export function TitreCordes({ texte, className, delay = 0, as = "h2" }: { texte: string; className?: string; delay?: number; as?: "h1" | "h2" | "h3" }) {
  const Tag = motion[as];
  let em = false;
  const mots = texte.split(" ").map((brut) => {
    const debut = brut.startsWith("*");
    if (debut) em = true;
    const accent = em;
    if (brut.replace(/[.,!?]$/, "").endsWith("*")) em = false;
    return { m: brut.replace(/\*/g, ""), accent };
  });
  return (
    <Tag className={className} initial="h" whileInView="v" viewport={{ once: true, margin: "-10% 0px" }}>
      {mots.map(({ m, accent }, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={accent ? "inline-block italic text-[var(--accent,var(--color-laiton-fonce))]" : "inline-block"}
            variants={{ h: { y: "105%", rotate: 4 }, v: { y: "0%", rotate: 0 } }}
            transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {m}
            {i < mots.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
