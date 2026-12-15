"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Menu, Volume2, VolumeX, X, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useSelection, useSon } from "@/lib/store";

const LIENS = [
  { href: "/catalogue", label: "Boutique" },
  { href: "/prestations", label: "Prestations" },
  { href: "/formations", label: "Formations" },
  { href: "/suivi", label: "Suivi commande" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Nous trouver" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [cache, setCache] = useState(false);
  const [menu, setMenu] = useState(false);
  const { actif, basculer } = useSon();
  const lignes = useSelection((s) => s.lignes);
  const setOuvert = useSelection((s) => s.setOuvert);
  const [monte, setMonte] = useState(false);
  useEffect(() => setMonte(true), []);
  const nb = monte ? lignes.reduce((a, l) => a + l.qte, 0) : 0;

  useEffect(() => {
    let last = 0;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setCache(y > 400 && y > last);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMenu(false); }, [pathname]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 md:px-6 md:pt-4",
          cache && !menu ? "-translate-y-[120%]" : "translate-y-0"
        )}
      >
        <div
          className={clsx(
            "mx-auto flex max-w-[1500px] items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 md:px-6",
            scrolled ? "border-ebene/10 bg-velin/85 text-ebene shadow-[0_10px_40px_-20px_rgba(22,17,13,.5)] backdrop-blur-xl" : "border-transparent bg-transparent text-velin mix-blend-normal"
          )}
        >
          <Link href="/" aria-label="Accueil Jiphi Music"><Logo clair={scrolled} baseline={false} /></Link>
          <nav className="hidden items-center gap-8 text-sm lg:flex">
            {LIENS.map((l) => (
              <Link key={l.href} href={l.href} className={clsx("lien-souligne py-2", pathname.startsWith(l.href) && "!bg-[length:100%_1px]")}>{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <button
              data-sound-control
              onClick={basculer}
              className="group flex h-10 items-center gap-2 rounded-full px-3 text-xs hover:bg-current/10"
              aria-label={actif ? "Couper le son" : "Activer le son"}
              title={actif ? "Son activé" : "Activer la musique et les instruments"}
            >
              {actif ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span className="kicker hidden !text-[0.6rem] sm:inline">{actif ? "Son" : "Muet"}</span>
            </button>
            <button onClick={() => setOuvert(true)} className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-current/10" aria-label="Ma sélection">
              <ShoppingBag className="h-[18px] w-[18px]" />
              {nb > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-laiton px-1 text-[10px] font-semibold text-ebene">{nb}</span>}
            </button>
            <button onClick={() => setMenu(true)} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-current/10 lg:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ebene p-6 text-velin"
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setMenu(false)} className="flex h-11 w-11 items-center justify-center rounded-full border border-velin/20" aria-label="Fermer"><X /></button>
            </div>
            <nav className="mt-12 flex flex-col gap-1">
              {LIENS.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
                  <Link href={l.href} className="display block break-words border-b border-velin/10 py-3 text-[clamp(2rem,9vw,3rem)]">{l.label}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="six-cordes mt-auto text-laiton" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
