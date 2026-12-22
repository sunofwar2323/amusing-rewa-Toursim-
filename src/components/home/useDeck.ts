"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/** Shared behaviour for the card decks: arrow keys, swipe and looping index. */
export function useDeck(length: number, start = 0) {
  const [active, setActive] = useState(start);
  const from = useRef<number | null>(null), moved = useRef(false);
  const go = (n: number) => setActive((a) => (((a + n) % length) + length) % length);
  /** Signed distance from the active card, wrapped so the deck has no ends. */
  const offset = (i: number) => { let d = i - active; if (length > 4) { if (d > length / 2) d -= length; if (d < -length / 2) d += length; } return d; };
  const bind = {
    onKeyDown: (e: KeyboardEvent) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } },
    onPointerDown: (e: PointerEvent) => { from.current = e.clientX; moved.current = false; },
    onPointerMove: (e: PointerEvent) => { if (from.current !== null && Math.abs(e.clientX - from.current) > 45) { go(e.clientX < from.current ? 1 : -1); from.current = null; moved.current = true; } },
    onPointerUp: () => { from.current = null; },
    onPointerLeave: () => { from.current = null; },
    onDragStart: (e: { preventDefault: () => void }) => e.preventDefault(),
    onClickCapture: (e: { preventDefault: () => void; stopPropagation: () => void }) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } },
  };
  return { active, setActive, go, offset, bind };
}
