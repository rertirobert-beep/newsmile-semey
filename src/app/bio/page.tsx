"use client";
import Link from "next/link";
import { ArrowUpRight, CreditCard, Gift, Globe, MapPin, Phone } from "lucide-react";
import { client } from "@/config/client";
import { useLang } from "@/lib/lang";
import { LangSwitch, Logo, OpenStatus, VisitTracker, WhatsAppButton } from "@/components/ui";

const row = "group flex w-full items-center gap-4 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 font-bold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[.98]";
const iconBox = "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent";
const arrow = <ArrowUpRight className="ml-auto h-5 w-5 text-slate-300 transition group-hover:text-accent" />;

export default function Bio() {
  const { lang } = useLang();
  const u = client.ui;
  return (
    <main className="mx-auto min-h-screen max-w-md bg-soft pb-8 shadow-xl">
      <VisitTracker />
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0A1B52] via-accent to-[#2b5be0] px-5 pb-14 pt-5 text-white">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex justify-end"><LangSwitch dark /></div>
        <div className="relative mt-2 flex flex-col items-center text-center">
          <Logo size={104} ring />
          <h1 className="mt-4 text-2xl font-extrabold">{client.name}</h1>
          <p className="mt-1 text-sm text-white/80">{client.tagline[lang]} · {client.city[lang]}</p>
          <OpenStatus dark className="mt-4" />
        </div>
      </div>

      <div className="-mt-8 flex flex-col gap-3 px-4">
        <WhatsAppButton
          detail="bio-main"
          icon={false}
          className="group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-4 text-left text-white shadow-xl shadow-emerald-600/30 ring-4 ring-white"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/20"><Gift className="h-6 w-6" /></span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold">{u.bioMain[lang]}</span>
            <span className="text-sm font-medium text-white/85">{u.bioMainSub[lang]}</span>
          </span>
        </WhatsAppButton>

        <Link href="/" className={row}><span className={iconBox}><Globe className="h-5 w-5" /></span>{u.bioSite[lang]}{arrow}</Link>
        <WhatsAppButton text={client.installment.wa[lang]} detail="bio-kaspi" icon={false} className={`${row} !justify-start`}>
          <span className={iconBox}><CreditCard className="h-5 w-5" /></span>
          {u.bioKaspi[lang]}
          {arrow}
        </WhatsAppButton>
        <a href={client.mapUrl} target="_blank" rel="noopener noreferrer" className={row}><span className={iconBox}><MapPin className="h-5 w-5" /></span>{u.route[lang]}{arrow}</a>
        <a href={client.phoneHref} className={row}><span className={iconBox}><Phone className="h-5 w-5" /></span>{u.call[lang]}<span className="ml-auto text-sm font-semibold text-slate-400">{client.phone}</span></a>
      </div>
      <p className="mt-6 px-6 text-center text-xs text-slate-400">{client.address[lang]}</p>
    </main>
  );
}
