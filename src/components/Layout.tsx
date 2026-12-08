import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { useCountryName } from "@/lib/tx";
import { Phone, Moon, Sun, Menu, X, ArrowUpRight, Globe, ChevronDown, Check } from "lucide-react";
import { navigationItems } from "../data/navigationItems";
import { useCountry, kindLabel } from "../data/emergencyNumbers";
import { useAccessibility } from "../contexts/AccessibilityContext";
import { LANGUAGES } from "../lib/i18n";

export function Mark({ className = "" }: { className?: string }) {
  // a cross built from two strokes of an ECG trace
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="hsl(var(--primary))" />
      <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#fff" />
    </svg>
  );
}

function CallButton({ compact = false }: { compact?: boolean }) {
  const c = useCountry();
  const { t } = useTranslation();
  const cname = useCountryName();
  const [first] = c.nums;
  return (
    <a href={`tel:${first.number.replace(/\s/g, "")}`}
      className="sonar press inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground pl-3 pr-4 h-11 font-semibold shadow-[0_8px_24px_-8px_hsl(var(--primary)/0.7)]"
      aria-label={`${t("v2.call", "Call")} ${first.number}, ${t(`v2.kind.${first.kind}`, kindLabel[first.kind])}, ${cname(c)}`}>
      <span className="grid place-items-center w-7 h-7 rounded-full bg-white/20"><Phone className="w-4 h-4" /></span>
      <span className="tnum text-lg leading-none">{first.number}</span>
      {!compact && <span className="hidden lg:inline text-sm font-medium opacity-85">{cname(c)}</span>}
    </a>
  );
}

// Each language's name in the language currently shown, e.g. "German" / "德语" under "Deutsch".
function useLangLabel() {
  const { i18n } = useTranslation();
  return (code: string) => {
    try { return new Intl.DisplayNames([i18n.resolvedLanguage || "en"], { type: "language" }).of(code) || code; }
    catch { return code; }
  };
}

function LanguageSelect({ inline = false }: { inline?: boolean }) {
  const { t, i18n } = useTranslation();
  const label = useLangLabel();
  const current = i18n.resolvedLanguage || "en";
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (code: string) => { i18n.changeLanguage(code); setOpen(false); trigger.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    const i = Math.max(0, LANGUAGES.findIndex((l) => l.code === current));
    requestAnimationFrame(() => items.current[i]?.focus());
    const away = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open, current]);

  const onKey = (e: KeyboardEvent) => {
    const list = items.current.filter(Boolean) as HTMLButtonElement[];
    const at = list.indexOf(document.activeElement as HTMLButtonElement);
    const go = (n: number) => { e.preventDefault(); list[(n + list.length) % list.length]?.focus(); };
    if (e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowUp") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); trigger.current?.focus(); }
    else if (e.key === "Tab") setOpen(false);
  };

  if (inline) {
    // inside the phone menu: every language visible at once
    return (
      <div role="radiogroup" aria-label={t("v2.language", "Language")} className="grid grid-cols-2 gap-2 w-full">
        {LANGUAGES.map((l) => {
          const on = l.code === current;
          return (
            <button key={l.code} type="button" role="radio" aria-checked={on} lang={l.code} onClick={() => i18n.changeLanguage(l.code)}
              className={`press flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors ${on ? "border-foreground bg-foreground text-background" : "border-border bg-card/60 hover:border-foreground"}`}>
              <span className={`font-mono text-[11px] font-semibold tracking-wider ${on ? "opacity-70" : "text-muted-foreground"}`}>{l.code.toUpperCase()}</span>
              <span className="font-semibold leading-tight">{l.name}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const cur = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];
  return (
    <div ref={wrap} className="relative" onKeyDown={onKey}>
      <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        aria-label={`${t("v2.language", "Language")}: ${cur.name}`}
        className={`press inline-flex items-center h-11 rounded-full border pl-3 pr-3 gap-2 text-sm font-medium transition-colors ${open ? "border-foreground bg-card" : "border-border bg-card/60 hover:border-foreground"}`}>
        <Globe className="w-4 h-4 text-muted-foreground" aria-hidden />
        <span lang={cur.code}>{cur.name}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div role="menu" aria-label={t("v2.language", "Language")}
          className="lang-pop absolute right-0 top-[calc(100%+8px)] z-50 w-72 rounded-[22px] border border-border bg-card p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
          <p className="eyebrow text-muted-foreground px-3 pt-2 pb-1.5">{t("v2.language", "Language")}</p>
          {LANGUAGES.map((l, i) => {
            const on = l.code === current;
            return (
              <button key={l.code} ref={(el) => { items.current[i] = el; }} type="button" role="menuitemradio" aria-checked={on}
                onClick={() => pick(l.code)}
                className={`group w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left outline-none transition-colors focus-visible:bg-muted hover:bg-muted ${on ? "bg-muted" : ""}`}>
                <span className={`grid place-items-center w-9 h-9 shrink-0 rounded-xl font-mono text-[11px] font-semibold tracking-wider transition-colors ${on ? "bg-foreground text-background" : "bg-background border border-border text-muted-foreground group-hover:text-foreground"}`}>
                  {l.code.toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span lang={l.code} className="block font-semibold leading-tight">{l.name}</span>
                  {label(l.code).toLowerCase() !== l.name.toLowerCase() && (
                    <span className="block text-xs text-muted-foreground mt-0.5 truncate">{label(l.code)}</span>
                  )}
                </span>
                {on && <Check className="w-4 h-4 shrink-0 text-primary" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ThemeToggle() {
  const { t } = useTranslation();
  const { isDarkMode, toggleDarkMode } = useAccessibility();
  return (
    <button type="button" onClick={toggleDarkMode} aria-label={isDarkMode ? t("accessibility.lightMode", "Light mode") : t("accessibility.darkMode", "Dark mode")}
      className="press grid place-items-center w-11 h-11 rounded-full border border-border bg-card/60">
      {isDarkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
    </button>
  );
}

function DesktopNav() {
  const { t } = useTranslation();
  const [loc] = useLocation();
  const wrap = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0, on: false });
  const active = (p: string) => (p === "/" ? loc === "/" : loc.startsWith(p));

  useEffect(() => { // slide the pill under the active link
    const a = wrap.current?.querySelector<HTMLElement>('[aria-current="page"]');
    setPill(a ? { x: a.offsetLeft, w: a.offsetWidth, on: true } : (p) => ({ ...p, on: false }));
  }, [loc, t]);

  return (
    <nav aria-label="Main" className="hidden xl:block">
      <div ref={wrap} className="relative flex items-center gap-1 rounded-full border border-border bg-card/60 p-1">
        <span aria-hidden className="nav-pill absolute top-1 bottom-1 left-0 rounded-full bg-foreground"
          style={{ width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.on ? 1 : 0 }} />
        {navigationItems.map((it) => (
          <Link key={it.path} href={it.path} transition aria-current={active(it.path) ? "page" : undefined}
            className={`relative z-10 px-3.5 h-9 inline-flex items-center rounded-full text-sm font-medium transition-colors duration-300 ${active(it.path) ? "text-background" : "text-muted-foreground hover:text-foreground"}`}>
            {t(`nav.${it.key}`)}
          </Link>
        ))}
      </div>
    </nav>
  );
}

const TAB: Record<string, string> = { home: "Home", emergency: "Protocols", hospitals: "Hospitals", contacts: "Numbers" };

function MobileNav() {
  const { t } = useTranslation();
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [loc]);
  const active = (p: string) => (p === "/" ? loc === "/" : loc.startsWith(p));
  return (
    <>
      <nav aria-label="Main" className="xl:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-md grid grid-cols-5 rounded-[22px] border border-border bg-card/85 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgb(0_0_0/0.35)]">
          {navigationItems.filter((i) => i.tab).map((it) => {
            const I = it.icon;
            return (
              <Link key={it.path} href={it.path} transition aria-current={active(it.path) ? "page" : undefined}
                className={`press flex flex-col items-center justify-center gap-0.5 h-16 text-[11px] font-medium ${active(it.path) ? "text-primary" : "text-muted-foreground"}`}>
                <I className="w-5 h-5" /><span className="truncate max-w-[72px]">{t(`v2.tab.${it.key}`, { defaultValue: TAB[it.key] ?? t(`nav.${it.key}`) })}</span>
              </Link>
            );
          })}
          <button type="button" onClick={() => setOpen(true)} className="press flex flex-col items-center justify-center gap-0.5 h-16 text-[11px] font-medium text-muted-foreground">
            <Menu className="w-5 h-5" /><span>{t("v2.more", "More")}</span>
          </button>
        </div>
      </nav>
      {/* sheet */}
      <div className={`xl:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} aria-hidden={!open}>
        <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
        <div className={`absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-background p-5 pb-[max(20px,env(safe-area-inset-bottom))] transition-transform duration-500 [transition-timing-function:var(--ease-out)] ${open ? "translate-y-0" : "translate-y-full"}`} role="dialog" aria-modal="true" aria-label={t("v2.menu", "Menu")}>
          <div className="flex items-center justify-between mb-4">
            <span className="eyebrow text-muted-foreground">{t("v2.menu", "Menu")}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label={t("v2.close", "Close")} className="press grid place-items-center w-11 h-11 rounded-full border border-border"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {navigationItems.map((it) => {
              const I = it.icon;
              return (
                <Link key={it.path} href={it.path} transition className={`press flex items-center gap-3 rounded-2xl border p-4 font-medium ${active(it.path) ? "border-foreground" : "border-border"}`}>
                  <I className="w-5 h-5 text-primary" />{t(`nav.${it.key}`)}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 grid gap-3"><LanguageSelect inline /><ThemeToggle /></div>
        </div>
      </div>
    </>
  );
}

// The author's portfolio. Change it here when the portfolio moves to a new address.
const AUTHOR_URL = "https://temkas-portolfio.vercel.app";

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="mt-24 border-t border-border">
      <div className="container mx-auto px-5 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><Mark className="w-9 h-9" /><span className="font-display font-bold text-lg">{t("home.title", "International Emergency Guide")}</span></div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            {t("v2.footNote", "This guide supports, and never replaces, first-aid training or the instructions of the emergency dispatcher. In an emergency, always call first.")}
          </p>
        </div>
        <div>
          <p className="eyebrow text-muted-foreground mb-3">{t("v2.footGuide", "Guide")}</p>
          <ul className="grid gap-2 text-sm">
            {navigationItems.map((i) => <li key={i.path}><Link href={i.path} transition className="hover:text-primary transition-colors">{t(`nav.${i.key}`)}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-muted-foreground mb-3">{t("v2.footSources", "Sources")}</p>
          <ul className="grid gap-2 text-sm">
            {[
              ["AHA Guidelines for CPR & ECC 2025", "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines"],
              ["European Resuscitation Council 2025", "https://www.cprguidelines.eu/"],
              ["IFRC First Aid Guidelines", "https://www.ifrc.org/document/international-first-aid-resuscitation-and-education-guidelines"],
              ["WHO fact sheets", "https://www.who.int/news-room/fact-sheets"],
            ].map(([l, h]) => (
              <li key={h}><a href={h} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary transition-colors">{l}<ArrowUpRight className="w-3.5 h-3.5" /></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="overflow-hidden border-t border-border">
        <p aria-hidden className="reveal-x font-display font-extrabold uppercase leading-[0.8] tracking-tight text-[18vw] text-foreground/[0.06] whitespace-nowrap py-4 -mb-[3vw]">{t("v2.callFirst", "Call first")}.</p>
      </div>
      <div className="container mx-auto px-5 py-6 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground pb-28 xl:pb-6">
        <span>{t("home.title", "International Emergency Guide")}</span>
        <a href={AUTHOR_URL} className="hover:text-primary">{t("v2.footBuilt", { name: "Temuulen Buuveibaatar", defaultValue: "Built by {{name}}" })}</a>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 12);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const [loc] = useLocation();
  useEffect(() => { scrollTo(0, 0); }, [loc]);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:rounded-full">{t("v2.skip")}</a>
      <header className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${scrolled ? "bg-background/80 backdrop-blur-xl border-border" : "border-transparent"}`}>
        <div className="container mx-auto px-5 h-[72px] flex items-center justify-between gap-4">
          <Link href="/" transition className="flex items-center gap-3 shrink-0">
            <Mark className="w-9 h-9" />
            <span className="font-display font-bold leading-tight text-[15px] hidden sm:block">Emergency<br />Guide</span>
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-2">
            <div className="hidden xl:flex items-center gap-2"><LanguageSelect /><ThemeToggle /></div>
            <CallButton />
          </div>
        </div>
      </header>
      <main id="main" className="flex-grow">{children}</main>
      <Footer />
      <MobileNav />
    </div>
  );
}
