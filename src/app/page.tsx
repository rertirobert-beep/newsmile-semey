"use client";
import { client } from "@/config/client";
import { useLang } from "@/lib/lang";
import { Img, Logo, LangSwitch, ToothIcon, VisitTracker, WhatsAppButton } from "@/components/ui";

const btn = "inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-semibold transition active:scale-[.98]";

export default function Home() {
  const { lang } = useLang();
  const u = client.ui;
  return (
    <main>
      <VisitTracker />
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <span className="font-semibold">{client.name}</span>
          </div>
          <LangSwitch />
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
        <div>
          <p className="mb-3 inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">{client.trust[lang]}</p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">{client.tagline[lang]}</h1>
          <p className="mt-4 text-slate-600">{client.subtitle[lang]}</p>
          <div className="mt-6 rounded-2xl border border-accent/20 bg-accent/5 p-5">
            <p className="text-lg font-bold text-accent">{client.promo.title[lang]}</p>
            <p className="mt-1 text-sm text-slate-600">{client.promo.note[lang]}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton className={`${btn} bg-accent text-white shadow-lg shadow-accent/20`} />
            <a href={client.phoneHref} className={`${btn} border border-slate-200 bg-white`}>{client.phone}</a>
          </div>
        </div>
        <Img src={client.images.hero} alt={client.name} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" fallback={<ToothIcon className="h-24 w-24" />} />
      </section>

      {/* Price */}
      <section className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="mb-4 text-2xl font-bold">{client.prices.title[lang]}</h2>
        <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white">
          {client.prices.items.map((p, i) => (
            <li key={i} className="flex items-center justify-between gap-4 px-5 py-4">
              <span>{p.name[lang]}</span>
              <span className="whitespace-nowrap font-semibold text-accent">{p.price[lang]}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Doctor */}
      <section className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="mb-4 text-2xl font-bold">{u.doctorTitle[lang]}</h2>
        <div className="flex flex-col gap-5 rounded-2xl border border-slate-100 bg-white p-5 sm:flex-row sm:items-center">
          <Img src={client.images.doctor} alt={client.doctor.name[lang]} className="h-40 w-40 shrink-0 rounded-2xl object-cover" fallback={<ToothIcon className="h-16 w-16" />} />
          <div>
            <p className="text-xl font-semibold">{client.doctor.name[lang]}</p>
            <p className="mt-1 text-slate-600">{client.doctor.role[lang]}</p>
            <p className="mt-1 text-slate-600">{client.doctor.exp[lang]}</p>
            <p className="mt-1 text-sm text-slate-500">{client.doctor.hours[lang]}</p>
          </div>
        </div>
      </section>

      {/* Installment */}
      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded-2xl bg-accent p-6 text-white md:p-8">
          <h2 className="text-2xl font-bold">{client.installment.title[lang]}</h2>
          <p className="mt-2 max-w-xl text-white/85">{client.installment.text[lang]}</p>
          <WhatsAppButton text={lang === "kz" ? "Сәлеметсіз бе! Kaspi 0-0-12 бөліп төлеу туралы білгім келеді." : "Здравствуйте! Хочу узнать про рассрочку Kaspi 0-0-12."} className={`${btn} mt-5 bg-white text-accent`} />
        </div>
      </section>

      {/* Contacts */}
      <section className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="mb-4 text-2xl font-bold">{u.contactsTitle[lang]}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-white p-5">
            <p className="font-medium">{client.address[lang]}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={client.mapUrl} target="_blank" rel="noopener noreferrer" className={`${btn} border border-slate-200 py-2.5`}>{u.route[lang]}</a>
              <a href={client.phoneHref} className={`${btn} border border-slate-200 py-2.5`}>{u.call[lang]}</a>
            </div>
          </div>
          <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white">
            {client.schedule.map((s, i) => (
              <li key={i} className="flex justify-between px-5 py-3">
                <span>{s.day[lang]}</span>
                <span className="font-medium">{s.time[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-4 py-10 pb-28 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {client.name} ·{" "}
        <a href={client.instagramUrl} className="underline" target="_blank" rel="noopener noreferrer">@{client.instagram}</a>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-100 bg-white/95 p-3 backdrop-blur md:hidden">
        <WhatsAppButton className={`${btn} w-full bg-accent text-white`} />
      </div>
    </main>
  );
}
