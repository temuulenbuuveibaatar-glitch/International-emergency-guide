import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertTriangle, ChevronDown, Pill, Search, ShieldAlert } from "lucide-react";
import { medications, type Medication } from "../data/medications";

const categoryFallback: Record<string, string> = {
  analgesic: "Pain Relievers",
  antibiotic: "Antibiotics",
  antihypertensive: "Blood Pressure & Heart Medications",
  nsaid: "Anti-inflammatory Drugs",
  emergency: "Emergency medicines",
  respiratory: "Breathing",
  cardiovascular: "Heart",
  antihistamine: "Allergy",
  gastro: "Stomach and gut",
  diabetes: "Diabetes",
  cholesterol: "Cholesterol",
  corticosteroid: "Steroids",
  anticoagulant: "Blood thinners",
  endocrine: "Hormones",
  psychiatric: "Mental health",
  dermatological: "Skin",
};

export default function Medications() {
  const { t } = useTranslation();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [open, setOpen] = useState<Set<string>>(new Set());

  const catLabel = (c: string) => t(`medications.categories.${c}`, categoryFallback[c] ?? c);
  // medicine text: meds.<id>.<field>, lists as meds.<id>.<field>1..n, English as fallback
  const tm = (m: Medication, f: "description" | "dosage" | "notes" | "genericName", v?: string) =>
    v ? t(`meds.${m.id}.${f}`, { defaultValue: v }) : undefined;
  const tl = (m: Medication, f: string, list?: string[]) =>
    (list ?? []).map((v, i) => t(`meds.${m.id}.${f}${i + 1}`, { defaultValue: v }));
  const formLabel = (f: string) => t(`v2.form.${f}`, f.replace(/_/g, " "));
  const categories = useMemo(() => Array.from(new Set(medications.map((m) => m.category))).sort(), []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return medications.filter((m) =>
      (category === "all" || m.category === category) &&
      (!s || `${m.name} ${t(`meds.${m.id}.name`, "")} ${m.genericName ?? ""} ${m.description} ${t(`meds.${m.id}.description`, "")} ${catLabel(m.category)}`.toLowerCase().includes(s)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category, t]);

  const toggle = (id: string) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const chip = (active: boolean) =>
    `press px-5 rounded-full border font-semibold transition-colors max-w-full text-left leading-tight py-2 h-auto min-h-12 ${active ? "bg-primary border-primary text-primary-foreground" : "border-border bg-card hover:border-foreground"}`;

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{medications.length} {t("v2.medsCount", "medicines")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        <span className="line-mask"><span>{t("nav.medications", "Medications")}</span></span>
      </h1>
      <p className="fade-in mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "200ms" } as CSSProperties}>
        {t("v2.medsLead", "Common medicines: what they are for, usual adult doses, side effects and warnings. Always read the label and follow your doctor or pharmacist.")}
      </p>

      <div className="fade-in sticky top-[72px] z-30 -mx-5 px-5 pt-4 pb-3 mt-8 bg-background/85 backdrop-blur-xl" style={{ "--d": "300ms" } as CSSProperties}>
        <label className="flex items-center gap-3 h-12 rounded-full border border-border bg-card px-4 focus-within:border-foreground transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
          <span className="sr-only">{t("v2.search", "Search")}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("v2.searchMeds", "Search: paracetamol, ibuprofen…")} className="flex-1 min-w-0 bg-transparent outline-none" />
        </label>
        {/* one scrolling row on phones, wrapped on wider screens */}
        <div role="group" aria-label={t("v2.filterCategory", "Category")}
          className="chip-row mt-3 -mx-5 px-5 flex gap-2 overflow-x-auto md:overflow-visible md:flex-wrap md:mx-0 md:px-0 snap-x scroll-px-5 md:scroll-px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={`${chip(category === "all")} shrink-0 snap-start whitespace-nowrap`}>
            {t("medications.allCategories", "All")} <span className="tnum opacity-60 ml-1">{medications.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`${chip(category === c)} shrink-0 snap-start whitespace-nowrap`}>
              {catLabel(c)} <span className="tnum opacity-60 ml-1">{medications.filter((m) => m.category === c).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 mt-4 items-start">
        {list.map((m, i) => {
          const isOpen = open.has(m.id);
          return (
            <article key={m.id} className="fade-in rounded-2xl border border-border bg-card overflow-hidden" style={{ "--d": `${350 + i * 60}ms` } as CSSProperties}>
              <button type="button" onClick={() => toggle(m.id)} aria-expanded={isOpen} className="press w-full text-left p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-muted shrink-0"><Pill className="w-6 h-6" /></span>
                  {m.rx ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                      <ShieldAlert className="w-3.5 h-3.5" />{t("v2.rxOnly", "Prescription only")}
                    </span>
                  ) : (
                    <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("v2.otc", "Over the counter")}
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-2xl leading-tight mt-5">{t(`meds.${m.id}.name`, m.name)}</h2>
                {m.genericName && <p className="text-sm text-muted-foreground">{tm(m, "genericName", m.genericName)}</p>}
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">{catLabel(m.category)}</p>
                <p className="mt-3 text-muted-foreground">{tm(m, "description", m.description)}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.dosageForm.map((f) => <span key={f} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{formLabel(f)}</span>)}
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                  {isOpen ? t("v2.showLess", "Show less") : t("v2.showDetails", "Dose, side effects, warnings")}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-border p-5 md:p-6 grid gap-5 text-sm">
                  {m.rx && (
                    <p className="rounded-xl border-2 border-primary bg-primary/5 p-3 font-medium">
                      {t("v2.rxNote", "Prescription only. Take it only if a doctor prescribed it for you, exactly as prescribed. The doses below are for reference.")}
                    </p>
                  )}
                  <div>
                    <h3 className="eyebrow text-muted-foreground">{t("medications.dosage", "Dosage")}</h3>
                    <p className="mt-2 rounded-xl bg-muted p-3">{tm(m, "dosage", m.dosage)}</p>
                  </div>
                  {(m.sideEffects.common.length > 0 || m.sideEffects.serious.length > 0) && <div className="grid gap-4 sm:grid-cols-2">
                    {m.sideEffects.common.length > 0 && <div>
                      <h3 className="eyebrow text-muted-foreground">{t("medications.commonSideEffects", "Common side effects")}</h3>
                      <ul className="mt-2 grid gap-1">{tl(m, "common", m.sideEffects.common).map((e) => <li key={e}>{e}</li>)}</ul>
                    </div>}
                    {m.sideEffects.serious.length > 0 && <div>
                      <h3 className="eyebrow text-primary flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" />{t("medications.seriousSideEffects", "Serious: seek medical help")}</h3>
                      <ul className="mt-2 grid gap-1">{tl(m, "serious", m.sideEffects.serious).map((e) => <li key={e}>{e}</li>)}</ul>
                    </div>}
                  </div>}
                  {m.interactions && m.interactions.length > 0 && (
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("medications.interactions", "Interacts with")}</h3>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {tl(m, "interaction", m.interactions).map((x) => <span key={x} className="rounded-full border border-border px-2.5 py-1 text-xs font-medium">{x}</span>)}
                      </div>
                    </div>
                  )}
                  <div>
                    <h3 className="eyebrow text-primary">{t("medications.contraindications", "Do not use if")}</h3>
                    <ul className="mt-2 grid gap-1">{tl(m, "contra", m.contraindications).map((c) => <li key={c} className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />{c}</li>)}</ul>
                  </div>
                  {m.warnings && m.warnings.length > 0 && (
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("medications.warnings", "Warnings")}</h3>
                      <ul className="mt-2 grid gap-1">{tl(m, "warning", m.warnings).map((w) => <li key={w} className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-foreground shrink-0" />{w}</li>)}</ul>
                    </div>
                  )}
                  {m.notes && <p className="rounded-xl bg-muted p-3">{tm(m, "notes", m.notes)}</p>}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {list.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">
          <p className="font-semibold text-foreground">{t("medications.noResults", "No medications found")}</p>
          <p className="mt-1">{t("medications.tryDifferentSearch", "Try a different name or category.")}</p>
        </div>
      )}

      <div className="mt-12 flex items-start gap-4 rounded-2xl border border-border bg-card p-5 md:p-6 max-w-3xl">
        <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
        <div className="text-sm">
          <p className="font-semibold">{t("medications.disclaimer", "Medical disclaimer")}</p>
          <p className="mt-1 text-muted-foreground">
            {t("medications.disclaimerText", "This information is for educational purposes only and should not replace professional medical advice. Always consult with your healthcare provider before starting, stopping, or changing any medication. In case of emergency, contact your local emergency services immediately.")}
          </p>
        </div>
      </div>
    </section>
  );
}
