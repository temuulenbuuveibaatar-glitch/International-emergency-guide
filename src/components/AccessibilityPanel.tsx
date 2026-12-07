import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Sun, Moon, Eye, Accessibility, X } from "lucide-react";
import { useAccessibility } from "../contexts/AccessibilityContext";
import { useTranslation } from "react-i18next";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Switch({ on, onToggle, icon, label }: { on: boolean; onToggle: () => void; icon: ReactNode; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onToggle}
      className={`press flex items-center justify-between w-full h-12 px-4 rounded-2xl bg-muted text-sm font-medium hover:bg-muted/70 transition-colors ${ring}`}>
      <span className="flex items-center gap-2">{icon}{label}</span>
      <span aria-hidden className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${on ? "bg-primary" : "bg-foreground/20"}`}>
        <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 [transition-timing-function:var(--ease-out)] ${on ? "translate-x-[22px]" : "translate-x-0.5"}`} />
      </span>
    </button>
  );
}

export default function AccessibilityPanel() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const {
    fontSize,
    setFontSize,
    isDarkMode,
    toggleDarkMode,
    highContrast,
    toggleHighContrast
  } = useAccessibility();

  const close = (refocus = true) => {
    setIsOpen(false);
    if (refocus) toggleRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    // move focus into the panel, close on Escape or a click outside
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); close(); } };
    const onDown = (e: PointerEvent) => {
      const n = e.target as Node;
      if (!panelRef.current?.contains(n) && !toggleRef.current?.contains(n)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [isOpen]);

  const sizes = [
    { v: "normal" as const, cls: "text-sm", label: t("v2.sizeNormal", "Normal") },
    { v: "large" as const, cls: "text-base", label: t("v2.sizeLarge", "Large") },
    { v: "x-large" as const, cls: "text-xl", label: t("v2.sizeXLarge", "Extra large") },
  ];

  return (
    <div className="fixed bottom-24 right-4 xl:bottom-6 xl:right-6 z-50 flex flex-col items-end print:hidden">
      {isOpen && (
        <div ref={panelRef} role="dialog" aria-modal="false" aria-labelledby={titleId}
          className="fade-in mb-3 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card text-card-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] overflow-hidden"
          style={{ animationDuration: "0.35s" }}>
          <div className="flex items-center justify-between gap-3 p-5 pb-3">
            <div>
              <p className="eyebrow text-primary">{t("v2.a11yEyebrow", "Display")}</p>
              <h2 id={titleId} className="font-display font-bold text-xl mt-1">
                {t("accessibility.title", "Accessibility Settings")}
              </h2>
            </div>
            <button type="button" onClick={() => close()} aria-label={t("v2.close", "Close")}
              className={`press grid place-items-center w-10 h-10 rounded-full border border-border hover:border-foreground transition-colors ${ring}`}>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 pt-2 grid gap-5">
            {/* Font size */}
            <div role="group" aria-labelledby={`${titleId}-size`}>
              <p id={`${titleId}-size`} className="eyebrow text-muted-foreground mb-2">
                {t("accessibility.fontSize", "Font Size")}
              </p>
              <div className="grid grid-cols-3 gap-1 rounded-2xl bg-muted p-1">
                {sizes.map((s) => {
                  const on = fontSize === s.v;
                  return (
                    <button key={s.v} type="button" aria-pressed={on} aria-label={s.label} onClick={() => setFontSize(s.v)}
                      className={`press h-11 rounded-xl font-display font-bold transition-colors ${s.cls} ${on ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"} ${ring}`}>
                      A
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Display mode */}
            <div>
              <p className="eyebrow text-muted-foreground mb-2">{t("accessibility.theme", "Display Mode")}</p>
              <Switch on={isDarkMode} onToggle={toggleDarkMode}
                icon={isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                label={isDarkMode ? t("accessibility.darkMode", "Dark Mode") : t("accessibility.lightMode", "Light Mode")} />
            </div>

            {/* High contrast */}
            <div>
              <p className="eyebrow text-muted-foreground mb-2">{t("accessibility.contrast", "High Contrast")}</p>
              <Switch on={highContrast} onToggle={toggleHighContrast}
                icon={<Eye className="w-4 h-4" />}
                label={t("accessibility.highContrast", "High Contrast")} />
            </div>
          </div>

          <p className="px-5 py-3 border-t border-border text-xs text-muted-foreground">
            {t("accessibility.note", "Settings are saved automatically and will persist when you return.")}
          </p>
        </div>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={isOpen ? t("v2.a11yClose", "Close accessibility settings") : t("v2.a11yOpen", "Open accessibility settings")}
        className={`press grid place-items-center w-12 h-12 rounded-full border border-border bg-card text-foreground shadow-[0_12px_32px_-12px_rgb(0_0_0/0.4)] hover:border-foreground transition-colors ${ring}`}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Accessibility className="w-5 h-5" />}
      </button>
    </div>
  );
}
