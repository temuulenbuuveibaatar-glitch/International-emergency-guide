import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

export type PickerOption = { value: string; label: string; hint?: string };

/**
 * A country (or filter) picker that replaces the native <select>: one chevron in every browser,
 * readable in light and dark, keyboard friendly (arrows, Home/End, type-ahead, Escape).
 * `tone="onPrimary"` is for the red call cards; the default sits on the page background.
 */
export default function CountryPicker({ value, options, onChange, label, icon, tone = "default", align = "left" }: {
  value: string;
  options: PickerOption[];
  onChange: (v: string) => void;
  label: string;
  icon?: ReactNode;
  tone?: "default" | "onPrimary";
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const i = Math.max(0, options.findIndex((o) => o.value === value));
    requestAnimationFrame(() => items.current[i]?.focus());
    const away = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open, options, value]);

  const pick = (v: string) => { onChange(v); setOpen(false); trigger.current?.focus(); };

  const onKey = (e: KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); }
      return;
    }
    const list = items.current.filter(Boolean) as HTMLButtonElement[];
    const at = list.indexOf(document.activeElement as HTMLButtonElement);
    const go = (n: number) => { e.preventDefault(); list[(n + list.length) % list.length]?.focus(); };
    if (e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowUp") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); trigger.current?.focus(); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      // type-ahead: jump to the next option starting with that letter
      const k = e.key.toLowerCase();
      const n = options.findIndex((o, i) => i > at && o.label.toLowerCase().startsWith(k));
      const m = n >= 0 ? n : options.findIndex((o) => o.label.toLowerCase().startsWith(k));
      if (m >= 0) go(m);
    }
  };

  const btn = tone === "onPrimary"
    ? `bg-white/15 hover:bg-white/25 text-current ${open ? "bg-white/25" : ""}`
    : `border bg-card ${open ? "border-foreground" : "border-border hover:border-foreground"}`;

  return (
    <div ref={wrap} className="relative min-w-0" onKeyDown={onKey}>
      <button ref={trigger} type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        aria-label={`${label}: ${cur?.label ?? ""}`}
        className={`press inline-flex max-w-full items-center gap-2 h-10 rounded-full pl-3.5 pr-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${btn}`}>
        {icon}
        <span className="truncate">{cur?.label}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div role="listbox" aria-label={label}
          className={`lang-pop absolute ${align === "right" ? "right-0" : "left-0"} top-[calc(100%+8px)] z-50 w-[min(18rem,calc(100vw-2.5rem))] max-h-[min(60vh,26rem)] overflow-y-auto overscroll-contain rounded-[22px] border border-border bg-card text-card-foreground p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]`}>
          <p className="eyebrow text-muted-foreground px-3 pt-2 pb-1.5">{label}</p>
          {options.map((o, i) => {
            const on = o.value === value;
            return (
              <button key={o.value} ref={(el) => { items.current[i] = el; }} type="button" role="option" aria-selected={on}
                onClick={() => pick(o.value)}
                className={`w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left outline-none transition-colors focus-visible:bg-muted hover:bg-muted ${on ? "bg-muted" : ""}`}>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-tight">{o.label}</span>
                  {o.hint && <span className="block text-xs text-muted-foreground mt-0.5 truncate">{o.hint}</span>}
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
