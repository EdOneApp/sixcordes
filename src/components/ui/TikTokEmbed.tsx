"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Loader2, ExternalLink } from "lucide-react";

const cache = new Map<string, string>();
const failed = new Set<string>();

export default function TikTokEmbed({ url, className }: { url: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [embedId, setEmbedId] = useState<string | null>(cache.get(url) || null);
  const [error, setError] = useState(failed.has(url));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } }, { rootMargin: "300px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || cache.has(url) || failed.has(url)) return;
    let cancelled = false;
    fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { embed_product_id?: string } | null) => {
        if (cancelled) return;
        if (data?.embed_product_id) { cache.set(url, data.embed_product_id); setEmbedId(data.embed_product_id); }
        else { failed.add(url); setError(true); }
      })
      .catch(() => { if (!cancelled) { failed.add(url); setError(true); } });
    return () => { cancelled = true; };
  }, [inView, url]);

  return (
    <div ref={ref} className={clsx("relative overflow-hidden bg-velin-2", className)}>
      {!embedId && !error && <div className="absolute inset-0 flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-ebene/30" /></div>}
      {error && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#25f4ee]/20 via-ebene to-[#fe2c55]/20 text-sm text-velin">
          <ExternalLink className="h-6 w-6" />
          Voir sur TikTok
        </a>
      )}
      {embedId && (
        <iframe
          src={`https://www.tiktok.com/player/v1/${embedId}?embed_from=oembed&music_info=1&description=1&autoplay=1&muted=1`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      )}
    </div>
  );
}
