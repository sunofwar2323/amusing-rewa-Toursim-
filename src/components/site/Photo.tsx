import Image from "next/image";
import type { Media } from "@/lib/media";

type Props = { media: Media; sizes: string; alt?: string; preload?: boolean; fill?: boolean; className?: string; position?: string };

export function Photo({ media: m, sizes, alt = m.alt, preload, fill, className, position }: Props) {
  return (
    <Image src={m.src} alt={alt} sizes={sizes} quality={preload ? 75 : 60} className={className} placeholder="blur" blurDataURL={m.blur}
      style={position ? { objectPosition: position } : undefined} {...(preload ? { preload: true, fetchPriority: "high" as const } : {})} {...(fill ? { fill: true } : { width: m.width, height: m.height })} />
  );
}
