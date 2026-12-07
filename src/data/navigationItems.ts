import { Home, Siren, Stethoscope, Pill, Activity, Building2, Phone, Flame, type LucideIcon } from "lucide-react";

export const navigationItems: { path: string; key: string; icon: LucideIcon; tab?: boolean }[] = [
  { path: "/", key: "home", icon: Home, tab: true },
  { path: "/emergency", key: "emergency", icon: Siren, tab: true },
  { path: "/hospitals", key: "hospitals", icon: Building2, tab: true },
  { path: "/contacts", key: "contacts", icon: Phone, tab: true },
  { path: "/treatment", key: "treatment", icon: Stethoscope },
  { path: "/medications", key: "medications", icon: Pill },
  { path: "/symptoms", key: "symptoms", icon: Activity },
  { path: "/fire-safety", key: "fireSafety", icon: Flame },
];
