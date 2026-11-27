/* eslint-disable @next/next/no-img-element */
import clsx from "clsx";
import { IMG, photo, type ImgKey } from "@/lib/media";

type Props = {
  k: ImgKey;
  alt: string;
  className?: string;
  w?: number;
  h?: number;
  priority?: boolean;
  sizes?: string;
};

/** Image Unsplash responsive (srcset généré côté CDN, sans passer par l'optimiseur Next). */
export default function Photo({ k, alt, className, w = 1600, h, priority, sizes = "100vw" }: Props) {
  const id = IMG[k];
  const ratio = h ? h / w : undefined;
  const widths = [480, 800, 1200, 1600, 2200].filter((x) => x <= Math.max(w, 800) * 1.4);
  const srcSet = widths.map((x) => `${photo(id, x, ratio ? Math.round(x * ratio) : undefined)} ${x}w`).join(", ");
  return (
    <img
      src={photo(id, w, h)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={clsx("h-full w-full object-cover", className)}
    />
  );
}
