"use client";

import Link from "@/components/site/Link";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useDismiss } from "@/components/useDismiss";
import { ChevronDown } from "./icons";

type Item = { href: string; label: string };
type Props = { label: string; items: Item[]; path: string };
const isHere = (items: Item[], path: string) => items.some((i) => i.href === path);

/** Desktop dropdown: opens on hover, press, Enter, Space or Down. Arrow keys move through it, Escape closes it. */
export function NavGroup({ label, items, path }: Props) {
  const box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null), timer = useRef(0), hovered = useRef(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => { hovered.current = false; setOpen(false); }, []);
  useDismiss(open, close, box, button);

  const links = () => [...box.current!.querySelectorAll<HTMLAnchorElement>("li a")];
  const enter = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; clearTimeout(timer.current); if (!open) { hovered.current = true; setOpen(true); } };
  const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") timer.current = window.setTimeout(close, 180); };
  // The first press after a hover keeps the menu open instead of shutting what the pointer just opened.
  const press = () => { if (hovered.current) hovered.current = false; else setOpen(!open); };
  const keys = (e: KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const go = () => { const all = links(), at = all.indexOf(document.activeElement as HTMLAnchorElement), last = all.length - 1; all[e.key === "Home" ? 0 : e.key === "End" ? last : e.key === "ArrowDown" ? (at === last ? 0 : at + 1) : at <= 0 ? last : at - 1].focus(); };
    if (open) go(); else { setOpen(true); requestAnimationFrame(() => requestAnimationFrame(go)); }
  };

  return (
    <div className="nav-group" ref={box} onPointerEnter={enter} onPointerLeave={leave} onKeyDown={keys}>
      <button ref={button} type="button" className={isHere(items, path) ? "here" : undefined} aria-expanded={open} aria-controls="nav-about" onClick={press}>{label}<ChevronDown /></button>
      <ul id="nav-about" className={open ? "open" : undefined}>
        {items.map((i) => <li key={i.href}><Link href={i.href} aria-current={i.href === path ? "page" : undefined} onClick={close}>{i.label}</Link></li>)}
      </ul>
    </div>
  );
}

/** The same group inside the mobile menu: tap to unfold. */
export function NavFold({ label, items, path, onPick }: Props & { onPick: () => void }) {
  const [open, setOpen] = useState(isHere(items, path));
  return (
    <div className="nav-fold">
      <button type="button" className={isHere(items, path) ? "here" : undefined} aria-expanded={open} aria-controls="fold-about" onClick={() => setOpen(!open)}>{label}<ChevronDown /></button>
      <ul id="fold-about" hidden={!open}>
        {items.map((i) => <li key={i.href}><Link href={i.href} aria-current={i.href === path ? "page" : undefined} onClick={onPick}>{i.label}</Link></li>)}
      </ul>
    </div>
  );
}
