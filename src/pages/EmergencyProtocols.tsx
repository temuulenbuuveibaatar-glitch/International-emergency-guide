import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import EmergencyProtocolCard, { protocolTitle } from "../components/EmergencyProtocolCard";
import { emergencyProtocols } from "../data/protocols";
import { metaFor } from "@/lib/protocolMeta";

export default function EmergencyProtocols() {
  const { t } = useTranslation();
  const [q, setQ] = useState("");
  const [urgentOnly, setUrgentOnly] = useState(false);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return emergencyProtocols.filter((p) =>
      (!urgentOnly || metaFor(p.id).urgent) &&
      (!s || `${protocolTitle(t, p.id, p.title)} ${p.title} ${p.description}`.toLowerCase().includes(s)));
  }, [q, urgentOnly, t]);

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{emergencyProtocols.length} {t("v2.protocolsCount", "protocols")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        <span className="line-mask"><span>{t("protocols.title", "Emergency Protocols")}</span></span>
      </h1>
      <p className="fade-in mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "200ms" } as CSSProperties}>{t("protocols.description")}</p>

      <div className="fade-in sticky top-[72px] z-30 -mx-5 px-5 py-4 mt-8 bg-background/85 backdrop-blur-xl flex flex-wrap gap-2" style={{ "--d": "300ms" } as CSSProperties}>
        <label className="flex-1 min-w-[220px] flex items-center gap-3 h-12 rounded-full border border-border bg-card px-4 focus-within:border-foreground transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
          <span className="sr-only">Search</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("v2.searchProtocols", "Search: bleeding, burn, stroke…")} className="flex-1 bg-transparent outline-none" />
        </label>
        <button type="button" aria-pressed={urgentOnly} onClick={() => setUrgentOnly(!urgentOnly)}
          className={`press h-12 px-5 rounded-full border font-semibold transition-colors ${urgentOnly ? "bg-primary border-primary text-primary-foreground" : "border-border bg-card"}`}>
          {t("v2.lifeThreatening", "Life-threatening")}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
        {list.map((p, i) => <EmergencyProtocolCard key={p.id} id={p.id} title={p.title} description={p.description} index={i} />)}
      </div>
      {list.length === 0 && <p className="py-20 text-center text-muted-foreground">{t("v2.noResults", "No protocol matches. Call your emergency number.")}</p>}
    </section>
  );
}
