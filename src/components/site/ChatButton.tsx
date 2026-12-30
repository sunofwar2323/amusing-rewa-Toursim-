"use client";

import { useCallback, useRef, useState } from "react";
import { useDismiss } from "@/components/useDismiss";
import { useT } from "@/i18n/client";
import { ChevronDown, CloseIcon, Speech, WeChatIcon, WhatsAppIcon } from "./icons";

/** Floating button on every page. WhatsApp opens a chat; WeChat can only be added by scanning its code. */
export function ChatButton({ whatsapp, wechat }: { whatsapp: string | null; wechat: string | null }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false), [code, setCode] = useState(false);
  const close = useCallback(() => { setOpen(false); setCode(false); }, []);
  useDismiss(open, close, box, button);

  return (
    <div className="chat" ref={box}>
      <div id="chat-options" className="chat-options" hidden={!open}>
        <p>{t("Chat with us")}</p>
        {whatsapp && <a className="chat-option whatsapp" href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener" onClick={close}><WhatsAppIcon /><span><strong>WhatsApp</strong><small>{whatsapp}</small></span></a>}
        {wechat && <button type="button" className="chat-option wechat" aria-expanded={code} aria-controls="chat-wechat" onClick={() => setCode(!code)}><WeChatIcon /><span><strong>{t("WeChat")}</strong><small>{t("Scan our QR code")}</small></span><ChevronDown /></button>}
        {wechat && <div id="chat-wechat" className="chat-code" hidden={!code}>
          {/* eslint-disable-next-line @next/next/no-img-element -- must stay a plain file so it can be saved or long-pressed */}
          <img src={wechat} alt={t("WeChat QR code for Amusing Rewa Travels")} width={602} height={602} loading="lazy" />
          <p>{t("Scan this in WeChat to add us as a contact. On this phone, save the code, then open Scan in WeChat and choose it from your album.")}</p>
          <a className="link" href={wechat} download="amusing-rewa-wechat.png">{t("Save QR code")}</a>
        </div>}
      </div>
      <button ref={button} type="button" className="chat-btn" aria-expanded={open} aria-controls="chat-options" aria-label={open ? t("Close chat options") : t("Chat with us")} onClick={() => (open ? close() : setOpen(true))}>{open ? <CloseIcon /> : <Speech />}</button>
    </div>
  );
}
