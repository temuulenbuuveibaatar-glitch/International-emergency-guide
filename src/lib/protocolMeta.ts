import { extraMeta } from "../data/protocolsExtra";
import {
  HeartPulse, HeartCrack, Wind, Droplet, ShieldPlus, Flame, Bone, Accessibility, Brain, Zap, Syringe, Snowflake,
  ThermometerSun, Waves, Candy, FlaskConical, Skull, Activity, Baby, HeartHandshake, Eye, Smile, PawPrint, FireExtinguisher, type LucideIcon,
} from "lucide-react";

// Icon + "call now" urgency per protocol id. Urgent ones get the red treatment.
export const protocolMeta: Record<string, { icon: LucideIcon; urgent: boolean }> = {
  "cpr-2025": { icon: HeartPulse, urgent: true },
  "heart-attack-2025": { icon: HeartCrack, urgent: true },
  "choking-2025": { icon: Wind, urgent: true },
  "respiratory-distress-2025": { icon: Wind, urgent: true },
  "bleeding-control-2025": { icon: Droplet, urgent: true },
  "trauma-assessment-2025": { icon: ShieldPlus, urgent: true },
  "burns-2025": { icon: Flame, urgent: false },
  "fractures-2025": { icon: Bone, urgent: false },
  "spinal-injury-2025": { icon: Accessibility, urgent: true },
  "head-injury-2025": { icon: Brain, urgent: true },
  "stroke-befast-2025": { icon: Brain, urgent: true },
  "seizure-2025": { icon: Zap, urgent: false },
  "anaphylaxis-2025": { icon: Syringe, urgent: true },
  "hypothermia-2025": { icon: Snowflake, urgent: false },
  "heat-illness-2025": { icon: ThermometerSun, urgent: true },
  "drowning-2025": { icon: Waves, urgent: true },
  "diabetic-emergency-2025": { icon: Candy, urgent: false },
  "overdose-naloxone-2025": { icon: Syringe, urgent: true },
  "poisoning-2025": { icon: FlaskConical, urgent: true },
  "shock-2025": { icon: Activity, urgent: true },
  "pediatric-emergencies-2025": { icon: Baby, urgent: true },
  "childbirth-2025": { icon: Baby, urgent: false },
  "mental-health-2025": { icon: HeartHandshake, urgent: false },
  "electrical-injury-2025": { icon: Zap, urgent: true },
  "eye-injury-2025": { icon: Eye, urgent: false },
  "dental-emergency-2025": { icon: Smile, urgent: false },
  "animal-bites-2025": { icon: PawPrint, urgent: false },
  "fire-emergency-2025": { icon: Flame, urgent: true },
  "fire-safety-equipment-2025": { icon: FireExtinguisher, urgent: false },
  ...extraMeta,
};
export const metaFor = (id: string) => protocolMeta[id] ?? { icon: Skull, urgent: false };
