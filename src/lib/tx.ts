import { useTranslation } from "react-i18next";

// Data text (symptoms, treatments, hospitals, fire safety) is keyed by a hash of its English,
// so the data files stay plain English and every language file carries a `d.<hash>` entry.
export const hk = (s: string) => {
  let h = 0x811c9dc5;
  for (const ch of s) { h ^= ch.codePointAt(0)!; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
};

export function useTx() {
  const { t } = useTranslation();
  return (s: string | undefined, vars?: Record<string, unknown>): string =>
    s ? (t(`d.${hk(s)}`, { defaultValue: s, ...vars }) as string) : "";
}

// Country names come from the browser in the reader's language; two codes need our own label.
export function useCountryName() {
  const { t, i18n } = useTranslation();
  return (c: { code: string; name: string }) => {
    if (c.code === "eu" || c.code === "cn") return t(`v2.countryName.${c.code}`, c.name);
    try {
      return new Intl.DisplayNames([i18n.language], { type: "region" }).of(c.code.toUpperCase()) || c.name;
    } catch {
      return c.name;
    }
  };
}
