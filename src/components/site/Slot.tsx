import Image from "next/image";
import type { Shot } from "@/lib/slots";
import { Mark } from "./icons";

type Props = { shot: Shot; sizes: string; alt?: string; preload?: boolean; bare?: boolean };

/** A picture in a fixed shape, or a labelled placeholder of the same shape. `bare` leaves the shape to the parent. */
export function Slot({ shot: s, sizes, alt = s.alt, preload, bare }: Props) {
  return (
    <span className={`slot${s.src ? "" : " empty"}`} style={bare ? undefined : { aspectRatio: `${s.width} / ${s.height}` }}>
      {s.src ? (
        <Image src={s.src} alt={alt} fill sizes={sizes} quality={preload ? 75 : 60} style={s.position ? { objectPosition: s.position } : undefined} {...(s.blur ? { placeholder: "blur" as const, blurDataURL: s.blur } : {})} {...(preload ? { preload: true, fetchPriority: "high" as const } : {})} />
      ) : (
        <>
          <span className="contours" />
          <Mark />
          {s.note && <span className="slot-note"><strong>{s.note.title}</strong><span>{s.alt}</span><code>{s.note.file}</code></span>}
        </>
      )}
    </span>
  );
}
