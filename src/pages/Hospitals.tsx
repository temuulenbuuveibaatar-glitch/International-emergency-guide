import { useMemo, useState, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { useTx, useCountryName } from "@/lib/tx";
import { Search, LocateFixed, Navigation, Phone, Globe, MapPinned, Clock } from "lucide-react";
import { hospitals, type Hospital } from "@/data/hospitals";
import { useCountry } from "@/data/emergencyNumbers";
import CountryPicker from "@/components/CountryPicker";

// Haversine distance in km.
const km = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const directions = (h: Hospital) => `https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}`;

export default function Hospitals() {
  const { t } = useTranslation();
  const tx = useTx();
  const here = useCountry();
  const cname = useCountryName();
  const [q, setQ] = useState("");
  const [country, setCountryFilter] = useState("all");
  const [me, setMe] = useState<{ lat: number; lng: number } | null>(null);
  const [locState, setLocState] = useState<"idle" | "busy" | "denied">("idle");

  const countryNames = useMemo(() => [...new Set(hospitals.map((h) => h.country))].sort(), []);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return hospitals
      .filter((h) => (country === "all" || h.country === country) && (!s || `${h.name} ${tx(h.name)} ${h.local ?? ""} ${h.city} ${tx(h.city)} ${h.country} ${tx(h.country)}`.toLowerCase().includes(s)))
      .map((h) => ({ h, d: me ? km(me, h) : null }))
      .sort((a, b) => (a.d ?? 0) - (b.d ?? 0) || a.h.country.localeCompare(b.h.country));
  }, [q, country, me]);

  const locate = () => {
    if (!navigator.geolocation) return setLocState("denied");
    setLocState("busy");
    navigator.geolocation.getCurrentPosition(
      (p) => { setMe({ lat: p.coords.latitude, lng: p.coords.longitude }); setCountryFilter("all"); setLocState("idle"); },
      () => setLocState("denied"),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };
  const nearestEr = me ? `https://www.google.com/maps/search/emergency+room/@${me.lat},${me.lng},13z` : maps("emergency room near me");

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{hospitals.length} {t("v2.hospitalsListed", "hospitals listed")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        <span className="line-mask"><span>{t("hospitals.title", "Hospitals")}</span></span>
      </h1>
      <p className="fade-in mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "200ms" } as CSSProperties}>
        {t("v2.hospitalsLead", "Major hospitals with 24-hour emergency departments. In a life-threatening emergency call {{n}} first: the ambulance takes you to the right hospital.", { n: here.nums[0].number })}
      </p>

      <div className="grid sm:grid-cols-2 gap-3 mt-8 fade-in" style={{ "--d": "300ms" } as CSSProperties}>
        <a href={nearestEr} target="_blank" rel="noopener noreferrer" className="wipe press flex items-center gap-4 rounded-2xl bg-foreground text-background p-5">
          <span className="w-12 h-12 rounded-xl bg-primary text-primary-foreground grid place-items-center"><MapPinned className="w-6 h-6" /></span>
          <span className="flex-1">
            <span className="block font-semibold text-lg">{t("v2.nearestEr", "Nearest emergency room")}</span>
            <span className="block text-sm opacity-70">{t("v2.opensMaps", "Opens live results in Google Maps")}</span>
          </span>
          <Navigation className="w-5 h-5" />
        </a>
        <button type="button" onClick={locate} disabled={locState === "busy"} className="press flex items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left">
          <span className="w-12 h-12 rounded-xl bg-muted grid place-items-center"><LocateFixed className={`w-6 h-6 ${locState === "busy" ? "animate-pulse" : ""}`} /></span>
          <span className="flex-1">
            <span className="block font-semibold text-lg">{me ? t("v2.sortedByDistance", "Sorted by distance") : t("v2.sortByDistance", "Sort by distance from me")}</span>
            <span className="block text-sm text-muted-foreground">
              {locState === "denied" ? t("v2.locationDenied", "Location unavailable. Search by city instead.") : t("v2.locationPrivate", "Your location stays on this device.")}
            </span>
          </span>
        </button>
      </div>

      {!countryNames.includes(here.name) && here.code !== "eu" && (
        <p role="status" className="mt-4 rounded-2xl border border-primary/40 bg-primary/5 p-4 text-sm font-medium">
          {t("v2.hospNone", { country: cname(here), num: here.nums[0].number, defaultValue: "No hospitals listed for {{country}} yet. Use Nearest emergency room above, or call {{num}}." })}
        </p>
      )}
      <p className="mt-4 text-sm text-muted-foreground max-w-2xl">
        {t("v2.hospCoverage", { n: countryNames.length, defaultValue: "This list covers {{n}} countries. Anywhere else, use Nearest emergency room: it searches live map data around you." })}
      </p>

      <div className="sticky top-[72px] z-30 -mx-5 px-5 py-4 mt-6 bg-background/85 backdrop-blur-xl flex flex-wrap gap-2">
        <label className="flex-1 min-w-[220px] flex items-center gap-3 h-12 rounded-full border border-border bg-card px-4 focus-within:border-foreground transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
          <span className="sr-only">{t("v2.searchHospitals", "Search hospitals")}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("v2.searchHospitalsPh", "Hospital or city")} className="flex-1 bg-transparent outline-none" />
        </label>
        <div className="flex items-center [&_button]:h-12">
          <CountryPicker label={t("v2.country", "Country")} value={country} onChange={setCountryFilter} align="right"
            options={[{ value: "all", label: t("v2.allCountries", "All countries") }, ...countryNames.map((c) => ({ value: c, label: tx(c) }))]} />
        </div>
      </div>

      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 mt-4">
        {list.map(({ h, d }) => (
          <li key={h.id} className="reveal rounded-2xl border border-border bg-card p-5 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm text-muted-foreground">{tx(h.city)}, {tx(h.country)}</span>
              {d !== null && <span className="tnum text-sm font-semibold whitespace-nowrap">{d < 10 ? d.toFixed(1) : Math.round(d)} km</span>}
            </div>
            <h2 className="font-display font-bold text-xl leading-tight mt-2">{tx(h.name)}</h2>
            <p className="flex items-center gap-2 text-sm mt-3"><Clock className="w-4 h-4 text-primary" />{t("v2.er24", "24-hour emergency department")}</p>
            {h.local && h.local !== tx(h.name) && <p className="text-sm text-muted-foreground mt-1">{h.local}</p>}
            {h.note && <p className="text-sm text-muted-foreground mt-2">{tx(h.note)}</p>}
            <div className="flex flex-wrap gap-2 mt-auto pt-5">
              <a href={directions(h)} target="_blank" rel="noopener noreferrer" className="press inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                <Navigation className="w-4 h-4" />{t("v2.directions", "Directions")}
              </a>
              {h.phone && <a href={`tel:${h.phone.replace(/[^\d+]/g, "")}`} className="press inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border text-sm font-semibold tnum"><Phone className="w-4 h-4" />{h.phone}</a>}
              {h.website && <a href={h.website} target="_blank" rel="noopener noreferrer" className="press inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border text-sm font-semibold"><Globe className="w-4 h-4" />{t("v2.website", "Website")}</a>}
            </div>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="py-20 text-center text-muted-foreground">{t("v2.noHospitals", "No hospital in this list matches. Use “Nearest emergency room” above.")}</p>}
      <p className="text-sm text-muted-foreground mt-8 max-w-2xl">{t("v2.hospitalsNote", "Names, locations and phone numbers checked against each hospital's own website or government listings. Phone numbers change: if one fails, call your emergency number.")}</p>
    </section>
  );
}
