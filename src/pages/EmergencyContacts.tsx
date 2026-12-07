import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { useCountryName } from "@/lib/tx";
import { Phone, MapPin } from "lucide-react";
import { countries, kindIcon, kindLabel, setCountry, useCountry } from "@/data/emergencyNumbers";

export default function EmergencyContacts() {
  const { t } = useTranslation();
  const cname = useCountryName();
  const here = useCountry();
  const [first, ...rest] = here.nums;
  const FirstIcon = kindIcon[first.kind];

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{countries.length - 1} {t("v2.countriesShort", "countries")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        <span className="line-mask"><span>{t("nav.contacts", "Emergency numbers")}</span></span>
      </h1>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-4 mt-10">
        <div className="fade-in rounded-[2rem] bg-primary text-primary-foreground p-6 md:p-10 flex flex-col gap-6" style={{ "--d": "200ms" } as CSSProperties}>
          <label className="flex items-center gap-3 text-sm font-semibold opacity-90">
            <MapPin className="w-4 h-4" />
            <span className="sr-only">{t("v2.country", "Country")}</span>
            <select value={here.code} onChange={(e) => setCountry(e.target.value)}
              className="bg-white/15 rounded-full px-4 h-10 outline-none focus-visible:ring-2 ring-white">
              {countries.map((c) => <option key={c.code} value={c.code} className="text-black">{cname(c)}</option>)}
            </select>
          </label>
          <a href={`tel:${first.number.replace(/\s/g, "")}`} className="press group flex items-end justify-between gap-6">
            <span>
              <span className="flex items-center gap-2 text-lg font-semibold"><FirstIcon className="w-5 h-5" />{t(`v2.kind.${first.kind}`, kindLabel[first.kind])}</span>
              <span className="block font-display font-extrabold tnum text-[clamp(80px,16vw,200px)] leading-[0.85] mt-2">{first.number}</span>
            </span>
            <span className="sonar shrink-0 w-20 h-20 rounded-full bg-white text-primary grid place-items-center">
              <Phone className="w-8 h-8" />
              <span className="sr-only">Call {first.number}</span>
            </span>
          </a>
        </div>
        <ul className="grid gap-3">
          {rest.map((n, i) => {
            const Icon = kindIcon[n.kind];
            return (
              <li key={n.number + n.kind} className="fade-in" style={{ "--d": `${300 + i * 80}ms` } as CSSProperties}>
                <a href={`tel:${n.number.replace(/\s/g, "")}`} className="wipe press flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                  <span className="wipe-icon w-12 h-12 rounded-xl bg-muted grid place-items-center"><Icon className="w-6 h-6" /></span>
                  <span className="flex-1">
                    <span className="block text-sm wipe-muted text-muted-foreground">{t(`v2.kind.${n.kind}`, kindLabel[n.kind])}</span>
                    <span className="block font-display font-bold tnum text-3xl">{n.number}</span>
                  </span>
                  <Phone className="wipe-arrow w-5 h-5" />
                </a>
              </li>
            );
          })}
          {rest.length === 0 && <li className="rounded-2xl border border-border p-5 text-muted-foreground">{t("v2.oneNumber", "One number covers police, fire and ambulance here.")}</li>}
        </ul>
      </div>

      <h2 className="font-display font-bold text-3xl md:text-5xl mt-20 mb-6 reveal">{t("v2.everyCountry", "Every country")}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((c) => (
          <button key={c.code} type="button" onClick={() => { setCountry(c.code); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            aria-pressed={c.code === here.code}
            className={`reveal press text-left rounded-2xl border p-5 transition-colors ${c.code === here.code ? "border-primary bg-primary/5" : "border-border bg-card hover:border-foreground"}`}>
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{cname(c)}</span>
              <span className="text-sm text-muted-foreground">{c.native !== cname(c) && c.native !== c.name && c.code !== "eu" ? c.native : ""}</span>
            </span>
            <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {c.nums.map((n) => (
                <span key={n.number + n.kind} className="text-sm"><b className="font-display tnum text-lg">{n.number}</b> <span className="text-muted-foreground">{t(`v2.kind.${n.kind}`, kindLabel[n.kind])}</span></span>
              ))}
            </span>
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mt-8 max-w-2xl">{t("v2.numbersNote", "Numbers checked against government and emergency-service sources. 112 also works from most mobile phones in Europe and many other countries.")}</p>
    </section>
  );
}
