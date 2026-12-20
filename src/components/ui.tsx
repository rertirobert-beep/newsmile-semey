"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { track, trackVisitOnce } from "@/lib/track";
import { client, waLink, type L } from "@/config/client";

export const tr = (l: L, lang: "ru" | "kz") => l[lang];

export function VisitTracker() {
  useEffect(() => trackVisitOnce(), []);
  return null;
}

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 text-sm font-medium">
      {(["ru", "kz"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 transition ${lang === l ? "bg-accent text-white" : "text-slate-600"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function WhatsAppButton({ text, className = "", children }: { text?: string; className?: string; children?: ReactNode }) {
  const { lang } = useLang();
  return (
    <a
      href={waLink(lang, text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp", { lang })}
      className={className}
    >
      {children ?? client.ui.book[lang]}
    </a>
  );
}

/** Картинка с заглушкой: нет файла — показывается нейтральный блок, без битой иконки. */
export function Img({ src, alt, className = "", fallback }: { src: string; alt: string; className?: string; fallback?: ReactNode }) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);
  if (!ok)
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-accent/10 to-slate-100 text-accent/60 ${className}`} aria-label={alt}>
        {fallback ?? <ToothIcon className="h-1/3 w-1/3 max-h-16 max-w-16" />}
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

export function ToothIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <path d="M12 6.5C10.5 4.5 6 4 5 8c-.7 3 1 5 1.5 8 .4 2.5 1.2 5 2.500 5s1.500-3 3-3 1.500 3 3 3 2.100-2.500 2.500-5c.5-3 2.200-5 1.500-8-1-4-5.500-3.500-7-1.500z" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ size = 64 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200">
      <Img src={client.images.logo} alt={client.name} className="h-full w-full object-cover" fallback={<ToothIcon className="h-1/2 w-1/2" />} />
    </div>
  );
}
