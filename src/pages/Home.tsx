import type { CSSProperties } from "react";
import { useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useCountryName } from "@/lib/tx";
import { ArrowRight, ArrowUpRight, Phone, Pause, Play, Building2, Pill, Activity, Stethoscope, Flame, WifiOff, Languages, UserX, ChevronDown } from "lucide-react";
import { emergencyProtocols } from "../data/protocols";
import { countries, useCountry, setCountry, kindLabel, kindIcon } from "../data/emergencyNumbers";
import EmergencyProtocolCard from "../components/EmergencyProtocolCard";
import { metaFor } from "@/lib/protocolMeta";

function Hero() {
  const { t } = useTranslation();
  const cname = useCountryName();
  const c = useCountry();
  const [first, ...rest] = c.nums;
  const lines = [t("v2.hero1", "When"), t("v2.hero2", "seconds"), t("v2.hero3", "count.")];
  return (
    <section className="relative overflow-hidden">
      {/* Live ECG monitor: the faint trace draws in, then a bright pen sweeps it forever, like a bedside monitor */}
      <svg aria-hidden viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute left-0 right-0 top-[46%] w-full h-40 md:h-56 text-primary pointer-events-none">
        <path className="ecg-path" pathLength={1000} fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"
          d="M0 120 H340 l18 -10 l14 10 H420 l12 -92 l16 162 l14 -90 H560 l20 -16 l18 16 H760 l12 -92 l16 162 l14 -90 H900 l18 -10 l14 10 H1200" />
        <path className="ecg-pen" pathLength={1000} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"
          d="M0 120 H340 l18 -10 l14 10 H420 l12 -92 l16 162 l14 -90 H560 l20 -16 l18 16 H760 l12 -92 l16 162 l14 -90 H900 l18 -10 l14 10 H1200" />
        <circle className="beat" cx="1188" cy="120" r="6" fill="currentColor" />
      </svg>

      <div className="container mx-auto px-5 pt-10 pb-16 md:pt-16 md:pb-24 grid gap-12 lg:grid-cols-[1.25fr_1fr] items-end relative">
        <div className="min-w-0">
          <p className="eyebrow text-muted-foreground fade-in">{t("v2.eyebrow", "International Emergency Guide")}</p>
          <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-tight text-[clamp(52px,11vw,168px)] lg:text-[clamp(60px,6.8vw,132px)] mt-5">
            {lines.map((l, i) => (
              <span key={i} className="line-mask"><span style={{ "--d": `${120 + i * 110}ms` } as CSSProperties}>
                {i === 2 && /[.。]$/.test(l) ? <>{l.slice(0, -1)}<span className="text-primary">{l.slice(-1)}</span></> : l}
              </span></span>
            ))}
          </h1>
          <p className="fade-in mt-8 max-w-xl text-lg text-muted-foreground" style={{ "--d": "520ms" } as CSSProperties}>
            {t("v2.heroLead", "Step-by-step first aid, the right emergency number for where you are, and the nearest hospitals. Eight languages. Works offline. No account.")}
          </p>
          <div className="fade-in mt-8 flex flex-wrap gap-3" style={{ "--d": "620ms" } as CSSProperties}>
            <Link href="/emergency/cpr-2025" transition className="press group inline-flex items-center gap-3 h-14 pl-6 pr-2 rounded-full bg-foreground text-background font-semibold">
              {t("v2.startCpr", "Someone is not breathing")}
              <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-white transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"><ArrowRight className="w-5 h-5" /></span>
            </Link>
            <Link href="/emergency" transition className="press inline-flex items-center gap-2 h-14 px-6 rounded-full border border-border font-semibold hover:border-foreground transition-colors">
              {t("home.emergencyButton", "Emergency Protocols")}
            </Link>
          </div>
        </div>

        {/* the call card: one tap to the right number */}
        <div className="fade-in min-w-0 rounded-[28px] bg-primary text-primary-foreground p-6 md:p-7 shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.8)]" style={{ "--d": "380ms" } as CSSProperties}>
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow opacity-85">{t("v2.callFirst", "Call first")}</span>
            <label className="relative inline-flex items-center gap-1 rounded-full bg-white/15 pl-3 pr-2 h-9 text-sm font-medium">
              <span className="sr-only">{t("v2.country", "Country")}</span>
              <select value={c.code} onChange={(e) => setCountry(e.target.value)} className="bg-transparent appearance-none pr-5 outline-none cursor-pointer [&>option]:text-black">
                {countries.map((x) => <option key={x.code} value={x.code}>{cname(x)}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-2 pointer-events-none" />
            </label>
          </div>
          <a href={`tel:${first.number.replace(/\s/g, "")}`} className="press mt-6 flex items-center gap-5 group">
            <span className="grid place-items-center w-16 h-16 rounded-full bg-white text-primary shrink-0 transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:rotate-[-12deg]"><Phone className="w-7 h-7" /></span>
            <span>
              <span className="block font-display font-extrabold tnum text-[64px] leading-none">{first.number}</span>
              <span className="block mt-1 font-medium opacity-90">{t(`v2.kind.${first.kind}`, kindLabel[first.kind])}</span>
            </span>
          </a>
          {rest.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {rest.map((n) => {
                const I = kindIcon[n.kind];
                return (
                  <li key={n.number + n.kind}>
                    <a href={`tel:${n.number.replace(/[\s-]/g, "")}`} className="press flex items-center gap-2.5 rounded-2xl bg-white/12 hover:bg-white/20 transition-colors p-3">
                      <I className="w-4 h-4 shrink-0 opacity-90" />
                      <span className="min-w-0"><span className="block font-bold tnum leading-tight">{n.number}</span><span className="block text-xs opacity-85 truncate">{t(`v2.kind.${n.kind}`, kindLabel[n.kind])}</span></span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const [paused, setPaused] = useState(false);
  const cname = useCountryName();
  const items = countries.filter((c) => c.code !== "eu").map((c) => `${cname(c)} ${c.nums[0].number}`);
  return (
    <section aria-label="Emergency numbers around the world" className="border-y border-border py-5 relative">
      <div className="marquee" data-paused={paused}>
        {[0, 1].map((k) => (
          <div key={k} className="marquee-track" aria-hidden={k === 1}>
            {items.map((s) => {
              const i = s.lastIndexOf(" ");
              return <span key={s} className="whitespace-nowrap font-display font-bold text-2xl md:text-3xl">{s.slice(0, i)} <span className="text-primary tnum">{s.slice(i + 1)}</span></span>;
            })}
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play ticker" : "Pause ticker"}
        className="press absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-background border border-border">
        {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
      </button>
    </section>
  );
}

function Quick() {
  const { t } = useTranslation();
  const urgent = emergencyProtocols.filter((p) => metaFor(p.id).urgent).slice(0, 8);
  return (
    <section className="container mx-auto px-5 pt-24">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <div>
          <p className="eyebrow text-primary">01</p>
          <h2 className="reveal font-display font-extrabold uppercase text-[clamp(36px,6vw,80px)] leading-[0.92] mt-3">{t("v2.whatHappening", "What is happening?")}</h2>
        </div>
        <Link href="/emergency" transition className="press inline-flex items-center gap-2 font-semibold hover:text-primary transition-colors">
          {t("v2.allProtocols", "All {{n}} protocols", { n: emergencyProtocols.length })}<ArrowUpRight className="w-5 h-5" />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {urgent.map((p, i) => <EmergencyProtocolCard key={p.id} id={p.id} title={p.title} description={p.description} index={i} />)}
      </div>
    </section>
  );
}

function Facts() {
  const { t } = useTranslation();
  const facts = [
    { v: String(emergencyProtocols.length), k: t("v2.factProtocols", "first-aid protocols"), I: Activity },
    { v: String(countries.length - 1), k: t("v2.factCountries", "countries' emergency numbers"), I: Phone },
    { v: "8", k: t("v2.factLanguages", "languages"), I: Languages },
    { v: "0", k: t("v2.factAccounts", "accounts or logins needed"), I: UserX },
  ];
  return (
    <section className="container mx-auto px-5 pt-24">
      <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        {facts.map(({ v, k, I }) => (
          <div key={k} className="reveal border-b border-r border-border p-6 md:p-8">
            <I className="w-5 h-5 text-primary" />
            <p className="font-display font-extrabold tnum text-[clamp(44px,6vw,88px)] leading-none mt-6">{v}</p>
            <p className="mt-3 text-sm text-muted-foreground">{k}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Tools() {
  const { t } = useTranslation();
  const tools = [
    { href: "/hospitals", I: Building2, k: "hospitals", d: t("v2.toolHospitals", "Find hospitals near you on a live map, with routes and phone numbers."), big: true },
    { href: "/medications", I: Pill, k: "medications", d: t("v2.toolMeds", "Common medicines: what they are for, usual adult doses, and warnings.") },
    { href: "/symptoms", I: Activity, k: "symptoms", d: t("v2.toolSymptoms", "Check warning signs and learn when to call for help. Not a diagnosis.") },
    { href: "/treatment", I: Stethoscope, k: "treatment", d: t("v2.toolTreatment", "Clinical reference for trained responders.") },
    { href: "/fire-safety", I: Flame, k: "fireSafety", d: t("v2.toolFire", "Extinguishers, alarms and what to do when there is fire.") },
  ];
  return (
    <section className="container mx-auto px-5 pt-24">
      <p className="eyebrow text-primary">02</p>
      <h2 className="reveal font-display font-extrabold uppercase text-[clamp(36px,6vw,80px)] leading-[0.92] mt-3 mb-10">{t("v2.tools", "Everything else")}</h2>
      <div className="grid gap-3 md:grid-cols-3 md:grid-rows-2">
        {tools.map(({ href, I, k, d, big }) => (
          <Link key={href} href={href} transition className={`wipe reveal flex flex-col rounded-[22px] border border-border bg-card p-6 ${big ? "md:row-span-2 min-h-[320px]" : "min-h-[180px]"}`}>
            <div className="flex items-start justify-between">
              <span className="wipe-icon grid place-items-center w-12 h-12 rounded-2xl bg-muted"><I className="w-6 h-6" /></span>
              <ArrowUpRight className="wipe-arrow w-5 h-5" />
            </div>
            <div className="mt-auto pt-8">
              <h3 className={`font-display font-bold leading-tight ${big ? "text-4xl" : "text-xl"}`}>{t(`nav.${k}`)}</h3>
              <p className="wipe-muted mt-2 text-sm text-muted-foreground max-w-sm">{d}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Offline() {
  const { t } = useTranslation();
  return (
    <section className="container mx-auto px-5 pt-24">
      <div className="reveal rounded-[28px] bg-foreground text-background p-8 md:p-14 grid gap-8 md:grid-cols-[auto_1fr] items-center">
        <span className="grid place-items-center w-20 h-20 rounded-3xl bg-background/10"><WifiOff className="w-9 h-9" /></span>
        <div>
          <h2 className="font-display font-extrabold uppercase text-[clamp(28px,4vw,56px)] leading-[0.95]">{t("v2.offlineTitle", "No signal? Still works.")}</h2>
          <p className="mt-4 max-w-2xl opacity-75">{t("v2.offlineBody", "After your first visit, the protocols and numbers are saved on your phone. Add it to your home screen and it opens like an app, even in airplane mode.")}</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Quick />
      <Facts />
      <Tools />
      <Offline />
    </>
  );
}
