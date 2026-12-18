"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

const cache = new Map<string, string>();

export default function TikTokEmbed({ url, className }: { url: string; className?: string }) {
  const [embedId, setEmbedId] = useState<string | null>(cache.get(url) || null);

  useEffect(() => {
    if (cache.has(url)) return;
    let cancelled = false;
    fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { embed_product_id?: string } | null) => {
        if (cancelled || !data?.embed_product_id) return;
        cache.set(url, data.embed_product_id);
        setEmbedId(data.embed_product_id);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [url]);

  return (
    <div className={clsx("relative overflow-hidden bg-velin-2", className)}>
      {!embedId && <div className="absolute inset-0 flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-ebene/30" /></div>}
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
