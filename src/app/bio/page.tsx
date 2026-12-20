"use client";
import Link from "next/link";
import { client } from "@/config/client";
import { useLang } from "@/lib/lang";
import { LangSwitch, Logo, VisitTracker, WhatsAppButton } from "@/components/ui";

const row = "flex w-full items-center justify-center rounded-2xl px-5 py-4 text-center font-semibold shadow-sm transition active:scale-[.98]";

export default function Bio() {
  const { lang } = useLang();
  const u = client.ui;
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center px-5 py-8">
      <VisitTracker />
      <div className="self-end"><LangSwitch /></div>
      <div className="mt-4"><Logo size={96} /></div>
      <h1 className="mt-4 text-center text-xl font-bold">{client.name}</h1>
      <p className="mt-1 text-center text-sm text-slate-500">{client.tagline[lang]} · {client.city[lang]}</p>
      <p className="mt-3 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{client.trust[lang]}</p>

      <div className="mt-6 flex w-full flex-col gap-3">
        <WhatsAppButton className={`${row} bg-accent text-white shadow-lg shadow-accent/20`}>{u.bioConsult[lang]}</WhatsAppButton>
        <Link href="/" className={`${row} border border-slate-200 bg-white`}>{u.bioSite[lang]}</Link>
        <WhatsAppButton
          text={lang === "kz" ? "Сәлеметсіз бе! Kaspi 0-0-12 бөліп төлеу туралы білгім келеді." : "Здравствуйте! Хочу узнать про рассрочку Kaspi 0-0-12."}
          className={`${row} border border-slate-200 bg-white`}
        >
          {client.installment.title[lang]}
        </WhatsAppButton>
        <a href={client.mapUrl} target="_blank" rel="noopener noreferrer" className={`${row} border border-slate-200 bg-white`}>{u.route[lang]}</a>
        <a href={client.phoneHref} className={`${row} border border-slate-200 bg-white`}>{u.call[lang]} · {client.phone}</a>
      </div>
      <p className="mt-auto pt-8 text-center text-xs text-slate-400">{client.address[lang]}</p>
    </main>
  );
}
