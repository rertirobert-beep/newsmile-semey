"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Clock, ExternalLink, MapPin, Phone, Star } from "lucide-react";
import { client, waLink } from "@/config/client";
import { useLang } from "@/lib/lang";
import { track } from "@/lib/track";
import { fill, Icon, Img, InstagramIcon, KaspiBadge, LangSwitch, Logo, OpenStatus, VisitTracker, WhatsAppButton, WhatsAppIcon, Year } from "@/components/ui";

const btnBase = "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold transition active:scale-[.98]";
const btnPrimary = `${btnBase} bg-ink text-white shadow-lg shadow-ink/20 hover:-translate-y-0.5 hover:bg-ink-hover hover:shadow-xl`;
const btnWa = btnPrimary;
const btnGhost = `${btnBase} border border-line bg-white text-ink hover:border-gold hover:bg-porcelain`;
const field = "h-12 w-full rounded-xl border border-line bg-white px-4 text-base outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20";
const card = "rounded-3xl border border-line bg-white shadow-[0_8px_30px_-14px_rgba(21,22,25,.12)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_-14px_rgba(21,22,25,.22)]";

function Section({ id, soft, children }: { id?: string; soft?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={soft ? "bg-porcelain" : "bg-white"}>
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">{children}</div>
    </section>
  );
}
const Kicker = ({ children }: { children: ReactNode }) => (
  <p className="mb-2 text-sm font-bold uppercase tracking-wider text-gold-deep">{children}</p>
);
const H2 = ({ children }: { children: ReactNode }) => <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{children}</h2>;

export default function Home() {
  const { lang } = useLang();
  const u = client.ui;
  const [doctor, setDoctor] = useState(-1);
  const chooseDoctor = (i: number) => {
    setDoctor(i);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <VisitTracker />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-line bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#" className="flex items-center gap-3">
            <Logo size={42} />
            <span className="hidden font-extrabold leading-tight sm:block">{client.name}</span>
            <span className="whitespace-nowrap font-extrabold sm:hidden">{client.shortName}</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted lg:flex">
            {client.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="transition hover:text-ink">{n.label[lang]}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch />
            <WhatsAppButton icon={false} detail="header" className="hidden rounded-xl bg-ink px-5 py-2.5 text-sm text-white shadow-md shadow-ink/20 hover:bg-ink-hover sm:inline-flex">
              {u.book[lang]}
            </WhatsAppButton>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-porcelain via-porcelain to-white">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-gold-soft blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[1.1fr_.9fr]">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink shadow-sm ring-1 ring-line">
              <Icon name="smile" className="h-4 w-4 text-gold" /> {client.trust[lang]}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">{client.heroTitle[lang]}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{client.subtitle[lang]}</p>

            <div className="mt-7 max-w-xl rounded-2xl border border-line border-l-4 border-l-gold bg-white p-5 shadow-sm">
              <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-gold-deep">{client.promo.badge[lang]}</span>
              <p className="mt-2 text-xl font-extrabold leading-snug text-ink md:text-2xl">{client.promo.title[lang]}</p>
              <p className="mt-1 text-sm text-muted">{client.promo.note[lang]}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppButton detail="hero" className={btnWa} />
              <a href="#services" className={btnGhost}>{u.seePrices[lang]} <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-rise [animation-delay:.15s]">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-gold/25 to-gold-soft blur-xl" />
            <Img
              src={client.images.hero}
              alt={client.name}
              className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl ring-8 ring-white"
            />
            <div className="absolute -left-3 top-8 animate-float rounded-2xl bg-white p-3 shadow-xl ring-1 ring-line sm:-left-8">
              <KaspiBadge className="text-sm" />
              <p className="mt-1.5 text-xs font-semibold text-muted">{client.installment.points[0][lang]}</p>
            </div>
            <div className="absolute -right-2 bottom-10 flex animate-float items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-line [animation-delay:1.5s] sm:-right-6">
              <Star className="h-5 w-5 fill-gold text-gold" />
              <span className="text-sm font-bold">{fill(u.rating[lang], { r: client.rating })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {client.trustItems.map((t, i) => (
            <div key={i} className={`${card} flex flex-col items-start gap-3 p-4 md:p-5`}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-soft text-gold"><Icon name={t.icon} className="h-5 w-5" /></span>
              <div>
                <p className="text-lg font-extrabold leading-tight">{t.title[lang]}</p>
                <p className="text-sm text-muted">{t.text[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <Section id="services">
        <Kicker>{client.services.kicker[lang]}</Kicker>
        <H2>{client.services.title[lang]}</H2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {client.services.items.map((s, i) => (
            <div key={i} className={`${card} relative flex flex-col p-6`}>
              {s.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-gold-deep">{client.services.popular[lang]}</span>
              )}
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-soft text-gold"><Icon name={s.icon} className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-bold">{s.name[lang]}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{s.desc[lang]}</p>
              <p className="mt-4 text-3xl font-extrabold text-ink">{s.price[lang]}</p>
              <WhatsAppButton text={s.wa[lang]} detail={s.name.ru} className="mt-4 rounded-xl border border-line bg-porcelain px-4 py-2.5 text-ink hover:border-ink hover:bg-ink hover:text-white">
                {client.services.book[lang]}
              </WhatsAppButton>
            </div>
          ))}
          <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-ink to-ink-2 p-6 text-white">
            <p className="text-xl font-extrabold leading-snug">{client.promo.title[lang]}</p>
            <WhatsAppButton detail="services-promo" className="mt-5 rounded-xl bg-white px-4 py-2.5 text-ink hover:bg-porcelain">{u.bookWa[lang]}</WhatsAppButton>
          </div>
        </div>
      </Section>

      {/* Why us */}
      <Section soft>
        <H2>{client.why.title[lang]}</H2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {client.why.items.map((w, i) => (
            <div key={i} className={`${card} p-6`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-gold shadow-lg shadow-ink/20"><Icon name={w.icon} className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-bold">{w.title[lang]}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{w.text[lang]}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Doctors */}
      <Section id="doctors">
        <div className="text-center">
          <Kicker>{u.doctorsKicker[lang]}</Kicker>
          <H2>{u.doctorsTitle[lang]}</H2>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {client.doctors.map((d, i) => (
            <article key={i} className={`${card} flex w-full flex-col overflow-hidden sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]`}>
              <Img src={d.photo} alt={d.name[lang]} className="aspect-[4/5] w-full object-cover object-top" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold leading-snug">{d.name[lang]}</h3>
                <p className="mt-1 font-semibold text-gold-deep">{d.role[lang]}</p>
                <p className="mt-2 text-sm font-semibold text-ink">{d.exp[lang]}</p>
                <p className="mt-1 flex items-start gap-1.5 text-sm text-muted"><Clock className="mt-0.5 h-4 w-4 shrink-0" /> {d.hours[lang]}</p>
                <div className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {d.tags.map((t, k) => (
                    <span key={k} className="rounded-full bg-porcelain px-3 py-1 text-xs font-semibold text-ink ring-1 ring-line">{t[lang]}</span>
                  ))}
                </div>
                <button type="button" onClick={() => chooseDoctor(i)} className={`${btnPrimary} mt-6 w-full`}>
                  {u.chooseDoctor[lang]} <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Reviews */}
      <Section id="reviews" soft>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <H2>{client.reviews.title[lang]}</H2>
            {client.reviews.sample && <p className="mt-2 text-sm font-semibold text-gold-deep">{client.reviews.sampleNote[lang]}</p>}
          </div>
          <a href={client.reviewsUrl} target="_blank" rel="noopener noreferrer" className={btnGhost}>
            {client.reviews.cta[lang]} <ExternalLink className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {client.reviews.items.map((r, i) => (
            <figure key={i} className={`${card} p-6`}>
              <div className="flex gap-0.5">{Array.from({ length: 5 }, (_, k) => <Star key={k} className="h-5 w-5 fill-gold text-gold" />)}</div>
              <blockquote className="mt-4 leading-relaxed text-ink/80">«{r.text[lang]}»</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-soft font-bold text-gold-deep">{r.name[lang][0]}</span>
                <span className="font-bold">{r.name[lang]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Kaspi */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink to-ink-2 p-8 text-white shadow-2xl shadow-ink/30 md:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-2xl" />
            <KaspiBadge className="text-lg md:text-xl" />
            <h2 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl">{client.installment.title[lang]}</h2>
            <p className="mt-3 max-w-xl text-white/80">{client.installment.text[lang]}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {client.installment.points.map((p, i) => (
                <li key={i} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 font-semibold ring-1 ring-white/15">
                  <Check className="h-5 w-5 shrink-0 text-wa-icon" /> {p[lang]}
                </li>
              ))}
            </ul>
            <WhatsAppButton text={client.installment.wa[lang]} detail="kaspi" className={`${btnBase} mt-8 bg-white text-ink hover:bg-porcelain`}>
              {client.installment.cta[lang]}
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <BookingForm doctor={doctor} setDoctor={setDoctor} />

      {/* Contacts */}
      <Section id="contacts">
        <H2>{u.contactsTitle[lang]}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className={`${card} p-7`}>
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold"><MapPin className="h-5 w-5" /></span>
              <p className="pt-2 text-lg font-bold leading-snug">{client.address[lang]}</p>
            </div>
            <OpenStatus className="mt-5" />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={client.mapUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}><MapPin className="h-4 w-4" /> {u.route[lang]}</a>
              <a href={client.phoneHref} className={btnGhost}><Phone className="h-4 w-4" /> {client.phone}</a>
            </div>
          </div>
          <ul className={`${card} divide-y divide-line overflow-hidden hover:translate-y-0`}>
            {client.schedule.map((s, i) => (
              <li key={i} className="flex items-center justify-between px-7 py-5 text-lg">
                <span className="font-semibold">{s.day[lang]}</span>
                <span className="font-bold text-gold-deep">{s.time[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <footer className="border-t border-line bg-porcelain">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 pb-28 text-sm text-muted md:flex-row md:pb-8">
          <span>© <Year /> {client.name}</span>
          <a href={client.instagramUrl} aria-label={`Instagram @${client.instagram}`} className="group inline-flex items-center gap-2 font-semibold transition hover:text-ink" target="_blank" rel="noopener noreferrer">
            <InstagramIcon className="h-5 w-5 transition group-hover:text-gold" />
            @{client.instagram}
          </a>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/90 p-3 backdrop-blur-xl md:hidden">
        <WhatsAppButton detail="sticky" className={`${btnWa} w-full`} />
      </div>
    </main>
  );
}

function Select({ label, value, onChange, children }: { label: string; value: number; onChange: (v: number) => void; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="relative mt-1.5 block">
        <select value={value} onChange={(e) => onChange(Number(e.target.value))} className={`${field} appearance-none pr-10 font-normal`}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted/60" />
      </span>
    </label>
  );
}

function BookingForm({ doctor, setDoctor }: { doctor: number; setDoctor: (i: number) => void }) {
  const { lang } = useLang();
  const b = client.booking;
  const [name, setName] = useState("");
  const [service, setService] = useState(-1);
  const [time, setTime] = useState(0);

  function submit(e: FormEvent) {
    e.preventDefault();
    const svc = service < 0 ? b.anyService : client.services.items[service].name;
    const doc = doctor < 0 ? b.anyDoctor : client.doctors[doctor].name;
    const msg = fill(b.message[lang], { name: name.trim() || b.noName[lang], service: svc[lang], doctor: doc[lang], time: b.times[time][lang] });
    track("form", { lang, detail: `${svc.ru} · ${doc.ru} · ${b.times[time].ru}` });
    window.open(waLink(lang, msg), "_blank", "noopener,noreferrer");
  }

  return (
    <Section id="booking" soft>
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <H2>{b.title[lang]}</H2>
          <p className="mt-3 text-muted">{b.text[lang]}</p>
        </div>
        <form onSubmit={submit} className={`${card} mt-8 grid gap-4 p-6 hover:translate-y-0 sm:grid-cols-2 md:p-8`}>
          <label className="block text-sm font-semibold">
            {b.name[lang]}
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" className={`${field} mt-1.5 font-normal`} />
          </label>
          <Select label={b.time[lang]} value={time} onChange={setTime}>
            {b.times.map((t, i) => <option key={i} value={i}>{t[lang]}</option>)}
          </Select>
          <Select label={b.service[lang]} value={service} onChange={setService}>
            <option value={-1}>{b.anyService[lang]}</option>
            {client.services.items.map((s, i) => <option key={i} value={i}>{s.name[lang]}</option>)}
          </Select>
          <Select label={b.doctor[lang]} value={doctor} onChange={setDoctor}>
            <option value={-1}>{b.anyDoctor[lang]}</option>
            {client.doctors.map((d, i) => <option key={i} value={i}>{d.name[lang]}</option>)}
          </Select>
          <button type="submit" className={`${btnBase} bg-emerald-deep text-white shadow-lg shadow-emerald-deep/25 hover:-translate-y-0.5 hover:brightness-110 sm:col-span-2`}><WhatsAppIcon className="h-5 w-5" /> {b.submit[lang]}</button>
        </form>
      </div>
    </Section>
  );
}
