"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Award, Baby, BadgeCheck, CreditCard, Crown, HeartPulse, MessageCircle, Microscope, ScanLine, Shield, Smile, Sparkles, Users, type LucideIcon,
} from "lucide-react";
import { useLang } from "@/lib/lang";
import { track, trackVisitOnce } from "@/lib/track";
import { client, waLink, type Lang } from "@/config/client";

export const icons: Record<string, LucideIcon> = {
  smile: Smile, sparkles: Sparkles, shield: Shield, crown: Crown, baby: Baby, scan: ScanLine, card: CreditCard, award: Award,
  pulse: HeartPulse, micro: Microscope, users: Users, badge: BadgeCheck,
};
export function Icon({ name, className = "" }: { name: string; className?: string }) {
  const C = icons[name] ?? Smile;
  return <C className={className} aria-hidden />;
}

export const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

export function VisitTracker() {
  useEffect(() => trackVisitOnce(), []);
  return null;
}

export function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-full p-0.5 text-sm font-semibold ${dark ? "bg-white/15 text-white" : "border border-slate-200 bg-white"}`}>
      {(["ru", "kz"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 transition ${lang === l ? (dark ? "bg-white text-accent" : "bg-accent text-white") : dark ? "text-white/80" : "text-slate-500 hover:text-ink"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function WhatsAppButton({
  text, detail, className = "", icon = true, children,
}: { text?: string; detail?: string; className?: string; icon?: boolean; children?: ReactNode }) {
  const { lang } = useLang();
  return (
    <a
      href={waLink(lang, text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp", { lang, ...(detail ? { detail } : {}) })}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition active:scale-[.98] ${className}`}
    >
      {icon && <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />}
      {children ?? client.ui.bookWa[lang]}
    </a>
  );
}

/** Картинка с заглушкой: нет файла — нейтральный блок, без битой иконки. */
export function Img({ src, alt, className = "", fallback }: { src: string; alt: string; className?: string; fallback?: ReactNode }) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);
  if (!ok)
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-accent/15 via-soft to-white text-accent/50 ${className}`} role="img" aria-label={alt}>
        {fallback ?? <Smile className="h-1/3 w-1/3 max-h-24 max-w-24" strokeWidth={1.2} />}
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

export function Logo({ size = 64, ring = false }: { size?: number; ring?: boolean }) {
  return (
    <div style={{ width: size, height: size }} className={`shrink-0 overflow-hidden rounded-full bg-white ${ring ? "ring-4 ring-white/40 shadow-2xl" : "ring-1 ring-slate-200"}`}>
      <Img src={client.images.logo} alt={client.name} className="h-full w-full object-cover" fallback={<Smile className="h-1/2 w-1/2" />} />
    </div>
  );
}

function nowInTz() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: client.timezone, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const g = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday"));
  return { day, h: Number(g("hour")) + Number(g("minute")) / 60 };
}

/** Статус «Открыто сейчас» по графику из конфига (считается на клиенте, без гидрационных рассинхронов). */
export function OpenStatus({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const { lang } = useLang();
  const [open, setOpen] = useState<null | { on: boolean; until: string }>(null);
  useEffect(() => {
    const calc = () => {
      const { day, h } = nowInTz();
      const slot = client.hours[day];
      setOpen({ on: !!slot && h >= slot[0] && h < slot[1], until: slot ? `${String(slot[1]).padStart(2, "0")}:00` : "" });
    };
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, []);
  if (!open) return <span className={`inline-block h-7 ${className}`} />;
  const text = open.on ? fill(client.ui.openNow[lang], { t: open.until }) : client.ui.closedNow[lang];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${dark ? "bg-white/15 text-white" : "bg-white text-ink shadow-sm ring-1 ring-slate-200"} ${className}`}>
      <span className="relative flex h-2 w-2">
        {open.on && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open.on ? "bg-emerald-500" : "bg-slate-400"}`} />
      </span>
      {text}
    </span>
  );
}

export const KaspiBadge = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex items-center rounded-lg bg-kaspi px-2.5 py-1 font-extrabold tracking-tight text-white ${className}`}>Kaspi 0-0-12</span>
);

export type { Lang };
