import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "../locales/en/translation.json";

export const LANGUAGES = [
  { code: "en", name: "English" }, { code: "mn", name: "Монгол" }, { code: "zh", name: "中文" }, { code: "ru", name: "Русский" },
  { code: "ko", name: "한국어" }, { code: "ja", name: "日本語" }, { code: "de", name: "Deutsch" }, { code: "es", name: "Español" },
];

// English ships in the bundle; the other seven load on demand (each is ~45 KB).
const locales = import.meta.glob<{ default: object }>(["../locales/*/translation.json", "!../locales/en/translation.json"]);

i18n
  .use(LanguageDetector)
  .use({ type: "backend", read(lng: string, _ns: string, cb: (e: unknown, d?: object) => void) {
    const load = locales[`../locales/${lng}/translation.json`];
    if (!load) return cb(null, {});
    load().then((m) => cb(null, m.default), (e) => cb(e));
  } } as never)
  .use(initReactI18next)
  .init({
    partialBundledLanguages: true,
    resources: { en: { translation: en } },
    supportedLngs: LANGUAGES.map((l) => l.code),
    nonExplicitSupportedLngs: true,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

i18n.on("languageChanged", (l) => { document.documentElement.lang = l === "zh" ? "zh-Hans" : l; });
export default i18n;
