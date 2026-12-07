// Emergency numbers by country. Only numbers checked against official sources are listed;
// the first entry of each country is the one the big call button dials.
import { useSyncExternalStore } from "react";
import { Ambulance, Flame, Shield, Siren, Anchor, Stethoscope, HeartHandshake, FlaskConical, Car, type LucideIcon } from "lucide-react";

export type Kind = "general" | "ambulance" | "fireamb" | "firesea" | "fire" | "police" | "coast" | "disaster" | "traffic" | "advice" | "crisis" | "poison";
export type Num = { number: string; kind: Kind };
export type Country = { code: string; name: string; native: string; nums: Num[] };

export const kindLabel: Record<Kind, string> = {
  general: "All emergencies", ambulance: "Ambulance", fireamb: "Fire & ambulance", firesea: "Fire, ambulance & sea rescue", fire: "Fire", police: "Police",
  coast: "Coast guard", disaster: "Emergency management", traffic: "Traffic accident", advice: "Medical advice (non-urgent)",
  crisis: "Suicide & crisis line", poison: "Poison control",
};
export const kindIcon: Record<Kind, LucideIcon> = {
  general: Siren, ambulance: Ambulance, fireamb: Ambulance, firesea: Ambulance, fire: Flame, police: Shield, coast: Anchor,
  disaster: Siren, traffic: Car, advice: Stethoscope, crisis: HeartHandshake, poison: FlaskConical,
};

const n = (number: string, kind: Kind): Num => ({ number, kind });
export const countries: Country[] = [
  { code: "mn", name: "Mongolia", native: "Монгол", nums: [n("103", "ambulance"), n("101", "fire"), n("102", "police"), n("105", "disaster")] },
  { code: "cn", name: "China (mainland)", native: "中国大陆", nums: [n("120", "ambulance"), n("119", "fire"), n("110", "police"), n("122", "traffic")] },
  { code: "hk", name: "Hong Kong", native: "香港", nums: [n("999", "general")] },
  { code: "tw", name: "Taiwan", native: "台灣", nums: [n("119", "fireamb"), n("110", "police")] },
  { code: "jp", name: "Japan", native: "日本", nums: [n("119", "fireamb"), n("110", "police"), n("118", "coast")] },
  { code: "kr", name: "South Korea", native: "한국", nums: [n("119", "firesea"), n("112", "police")] },
  { code: "ru", name: "Russia", native: "Россия", nums: [n("112", "general"), n("103", "ambulance"), n("101", "fire"), n("102", "police")] },
  { code: "kz", name: "Kazakhstan", native: "Қазақстан", nums: [n("112", "general"), n("103", "ambulance"), n("101", "fire"), n("102", "police")] },
  { code: "sg", name: "Singapore", native: "Singapore", nums: [n("995", "fireamb"), n("999", "police")] },
  { code: "in", name: "India", native: "भारत", nums: [n("112", "general"), n("108", "ambulance")] },
  { code: "ae", name: "United Arab Emirates", native: "الإمارات", nums: [n("998", "ambulance"), n("997", "fire"), n("999", "police")] },
  { code: "tr", name: "Türkiye", native: "Türkiye", nums: [n("112", "general")] },
  { code: "de", name: "Germany", native: "Deutschland", nums: [n("112", "fireamb"), n("110", "police"), n("116117", "advice")] },
  { code: "fr", name: "France", native: "France", nums: [n("112", "general"), n("15", "ambulance"), n("18", "fire"), n("17", "police")] },
  { code: "es", name: "Spain", native: "España", nums: [n("112", "general"), n("061", "ambulance"), n("091", "police")] },
  { code: "uk", name: "United Kingdom", native: "United Kingdom", nums: [n("999", "general"), n("112", "general"), n("111", "advice"), n("116 123", "crisis")] },
  { code: "eu", name: "Other EU country", native: "EU", nums: [n("112", "general")] },
  { code: "us", name: "United States", native: "United States", nums: [n("911", "general"), n("988", "crisis"), n("1-800-222-1222", "poison")] },
  { code: "ca", name: "Canada", native: "Canada", nums: [n("911", "general"), n("988", "crisis")] },
  { code: "mx", name: "Mexico", native: "México", nums: [n("911", "general")] },
  { code: "br", name: "Brazil", native: "Brasil", nums: [n("192", "ambulance"), n("193", "fire"), n("190", "police")] },
  { code: "au", name: "Australia", native: "Australia", nums: [n("000", "general"), n("112", "general")] },
  { code: "nz", name: "New Zealand", native: "New Zealand", nums: [n("111", "general")] },
];
export const byCode = (code: string) => countries.find((c) => c.code === code) ?? countries[0];

// Phones set the time zone from the network, so it follows where you ARE;
// language only says where you are FROM. Zone first, language second.
const ZONES: Record<string, string> = {
  "Asia/Ulaanbaatar": "mn", "Asia/Hovd": "mn", "Asia/Choibalsan": "mn", "Asia/Shanghai": "cn", "Asia/Urumqi": "cn",
  "Asia/Hong_Kong": "hk", "Asia/Taipei": "tw", "Asia/Tokyo": "jp", "Asia/Seoul": "kr", "Europe/Moscow": "ru",
  "Asia/Almaty": "kz", "Asia/Singapore": "sg", "Asia/Kolkata": "in", "Asia/Calcutta": "in", "Asia/Dubai": "ae",
  "Europe/Istanbul": "tr", "Europe/Berlin": "de", "Europe/Paris": "fr", "Europe/Madrid": "es", "Europe/London": "uk",
  "America/Mexico_City": "mx", "America/Sao_Paulo": "br", "Pacific/Auckland": "nz", "America/Toronto": "ca", "America/Vancouver": "ca",
};
const LANG_COUNTRY: Record<string, string> = { mn: "mn", zh: "cn", ja: "jp", ko: "kr", ru: "ru", de: "de", es: "es" };
export function guessCountry(): string {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (ZONES[tz]) return ZONES[tz];
  if (tz.startsWith("Australia/")) return "au";
  if (tz.startsWith("Europe/")) return "eu";
  if (tz.startsWith("America/")) return "us";
  return LANG_COUNTRY[navigator.language.slice(0, 2)] ?? "mn";
}

// One shared, remembered country for the whole app (header call button, numbers page, symptom checker).
const KEY = "ieg.country";
const listeners = new Set<() => void>();
const read = () => { try { const v = localStorage.getItem(KEY); if (v && countries.some((c) => c.code === v)) return v; } catch {} return guessCountry(); };
let current = read();
export function setCountry(code: string) {
  current = code;
  try { localStorage.setItem(KEY, code); } catch {}
  listeners.forEach((f) => f());
}
export function useCountry(): Country {
  const code = useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => current);
  return byCode(code);
}
