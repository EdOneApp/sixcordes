import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center bg-ebene px-6 text-center text-velin">
      <p className="kicker text-laiton">Erreur 404</p>
      <h1 className="display mt-6 text-7xl md:text-9xl">Fausse <em className="text-laiton">note.</em></h1>
      <svg viewBox="0 0 600 40" className="mt-10 w-[min(600px,90vw)]" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={i === 3 ? "M0 20 Q150 2 300 20 T600 20" : "M0 20 L600 20"} transform={`translate(0 ${i * 4 - 10})`} stroke="currentColor" strokeOpacity={i === 3 ? 1 : 0.3} className={i === 3 ? "text-laiton" : ""} fill="none" strokeWidth={1} />
        ))}
      </svg>
      <p className="mt-8 max-w-md text-velin/60">Cette page s&apos;est désaccordée. Revenons à la tonique.</p>
      <Link href="/" className="mt-10 rounded-full bg-velin px-6 py-3 text-sm text-ebene">Retour à l&apos;accueil</Link>
    </section>
  );
}
