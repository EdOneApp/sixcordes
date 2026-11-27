"use client";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Photo from "@/components/ui/Photo";
import { FAMILLES, produitsDe } from "@/lib/data";
import { video } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VIDEO_PAR_FAMILLE = { guitares: "cordes", violons: "violon", trompettes: "trompette" } as const;

/** Section épinglée : les trois familles défilent horizontalement au scroll. */
export default function Familles() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trois = FAMILLES.slice(0, 3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const t = track.current!;
        const dist = () => t.scrollWidth - window.innerWidth;
        const tween = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>(".fam-img").forEach((el) => {
          gsap.fromTo(el, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        gsap.to(".fam-progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: wrap }
  );

  return (
    <section ref={wrap} className="relative overflow-hidden bg-ebene text-velin lg:h-screen">
      <div className="pointer-events-none absolute inset-x-6 top-8 z-10 flex items-center justify-between md:inset-x-10">
        <p className="kicker text-laiton">Trois familles, une maison</p>
        <div className="hidden h-px w-64 bg-velin/15 lg:block"><div className="fam-progress h-px origin-left scale-x-0 bg-laiton" /></div>
      </div>
      <div ref={track} className="flex flex-col gap-6 px-6 py-24 lg:h-full lg:flex-row lg:items-center lg:gap-[6vw] lg:px-[8vw] lg:py-0">
        <div className="shrink-0 lg:w-[34vw]">
          <h2 className="display text-6xl md:text-8xl">
            Guitares, <em className="text-laiton">violons</em> & trompettes.
          </h2>
          <p className="mt-8 max-w-md text-velin/65">
            Trois façons de faire vibrer l&apos;air : la corde pincée, la corde frottée, la colonne d&apos;air. Faites défiler pour entrer dans chaque univers.
          </p>
        </div>
        {trois.map((f) => (
          <Link key={f.slug} href={`/univers/${f.slug}`} className="group relative block shrink-0 overflow-hidden rounded-[28px] lg:h-[74vh] lg:w-[58vw]">
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[16/10] lg:aspect-auto lg:h-full">
              <div className="fam-img absolute inset-0">
                <Photo k={f.cover} alt={f.nom} w={1800} sizes="(min-width:1024px) 58vw, 100vw" />
              </div>
              <video
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-70"
                src={video(VIDEO_PAR_FAMILLE[f.slug as keyof typeof VIDEO_PAR_FAMILLE])}
                muted
                loop
                playsInline
                preload="none"
                onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                onMouseLeave={(e) => e.currentTarget.pause()}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ebene via-ebene/20 to-transparent" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
              <div className="flex items-start justify-between">
                <span className="display text-[22vw] leading-none text-velin/15 lg:text-[11vw]">{f.numero}</span>
                <span className="kicker rounded-full border border-velin/20 px-3 py-1.5 backdrop-blur">{produitsDe(f.slug).length} modèles</span>
              </div>
              <div>
                <p className="kicker text-laiton-clair">{f.note}</p>
                <h3 className="display mt-3 text-6xl md:text-8xl">{f.nom}</h3>
                <p className="mt-3 max-w-lg text-velin/75">{f.accroche}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {f.types.map((t) => (
                    <span key={t.nom} className="rounded-full bg-velin/10 px-3 py-1.5 text-xs backdrop-blur">{t.nom}</span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
        <div className="hidden shrink-0 lg:block lg:w-[4vw]" />
      </div>
    </section>
  );
}
