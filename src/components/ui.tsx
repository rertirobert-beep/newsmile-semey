"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Award, Baby, BadgeCheck, CreditCard, Crown, HeartPulse, Microscope, ScanLine, Shield, Smile, Sparkles, Users, type LucideIcon,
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

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

export function VisitTracker() {
  useEffect(() => trackVisitOnce(), []);
  return null;
}

export function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-full p-0.5 text-sm font-semibold ${dark ? "bg-white/15 text-white" : "border border-line bg-white"}`}>
      {(["ru", "kz"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 transition ${lang === l ? (dark ? "bg-white text-ink" : "bg-ink text-white") : dark ? "text-white/80" : "text-muted hover:text-ink"}`}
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
      {icon && <WhatsAppIcon className="h-5 w-5 shrink-0 text-wa-icon" />}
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
      <div className={`flex items-center justify-center bg-gradient-to-br from-gold-soft via-porcelain to-white text-gold/60 ${className}`} role="img" aria-label={alt}>
        {fallback ?? <Smile className="h-1/3 w-1/3 max-h-24 max-w-24" strokeWidth={1.2} />}
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

export function Logo({ size = 64, ring = false }: { size?: number; ring?: boolean }) {
  return (
    <div style={{ width: size, height: size }} className={`shrink-0 rounded-full bg-white ${ring ? "p-1.5 ring-4 ring-white/20 shadow-2xl" : "ring-1 ring-line"}`}>
      <div className="h-full w-full overflow-hidden rounded-full">
        <Img src={client.images.logo} alt={client.name} className="h-full w-full object-cover" fallback={<Smile className="h-1/2 w-1/2" />} />
      </div>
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
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${dark ? "bg-white/15 text-white" : "bg-white text-ink shadow-sm ring-1 ring-line"} ${className}`}>
      <span className="relative flex h-2 w-2">
        {open.on && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wa-icon opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open.on ? "bg-wa-icon" : "bg-muted/50"}`} />
      </span>
      {text}
    </span>
  );
}

/** Текущий год: в статическом HTML — год сборки; после загрузки страницы текст сам обновляется до актуального (без пересборки). */
export function Year() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);
  return <span ref={ref} suppressHydrationWarning>{new Date().getFullYear()}</span>;
}

export const KaspiBadge = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex items-center rounded-lg bg-kaspi px-2.5 py-1 font-extrabold tracking-tight text-white ${className}`}>Kaspi 0-0-12</span>
);

export type { Lang };
