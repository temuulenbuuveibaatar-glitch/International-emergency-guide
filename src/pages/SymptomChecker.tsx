import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useTx, useCountryName } from "@/lib/tx";
import { AlertTriangle, ArrowUpRight, Check, Info, Phone, RotateCcw, ShieldAlert } from "lucide-react";
import { useCountry } from "@/data/emergencyNumbers";

type Group = "neurological" | "cardiovascular" | "respiratory" | "gastrointestinal" | "skin" | "general";

type Symptom = {
  id: string;
  name: string;
  group: Group;
  /** One of these alone is enough to call the emergency number now. */
  critical?: boolean;
  description: string;
};

type Urgency = "emergency" | "urgent" | "non-urgent";

/**
 * A group of warning signs to act on. Not a diagnosis.
 * `callOn`: any one of these symptoms is enough to show the group.
 * `signs`: two or more of these together show the group.
 * `requires`: when set, a `signs` match also needs at least one of these.
 * `{num}` in text is replaced with the selected country's emergency number.
 */
type WarningGroup = {
  id: string;
  name: string;
  urgency: Urgency;
  callOn?: string[];
  signs: string[];
  requires?: string[];
  about: string;
  actions: string[];
  redFlags: string[];
  protocol?: string;
};

const symptoms: Symptom[] = [
  // Neurological
  { id: "unresponsive", name: "Unresponsive or not breathing normally", group: "neurological", critical: true, description: "Does not wake or answer when you shout and tap their shoulders, or is only gasping" },
  { id: "facial_drooping", name: "Face drooping on one side", group: "neurological", critical: true, description: "One side of the face droops or the smile is uneven" },
  { id: "arm_weakness", name: "Sudden weakness on one side", group: "neurological", critical: true, description: "Sudden weakness or numbness in an arm or leg, especially on one side" },
  { id: "difficulty_speaking", name: "Speech difficulties", group: "neurological", critical: true, description: "Slurred speech, cannot speak, or cannot understand speech" },
  { id: "severe_headache", name: "Sudden severe headache", group: "neurological", critical: true, description: "Sudden headache, the worst ever, reaching full strength within about a minute" },
  { id: "confusion", name: "Sudden confusion or drowsiness", group: "neurological", critical: true, description: "Newly confused, disoriented, or very hard to wake" },
  { id: "seizure", name: "Seizure", group: "neurological", critical: true, description: "Uncontrolled jerking of the body, or sudden staring and loss of awareness" },
  { id: "vision_changes", name: "Sudden vision changes", group: "neurological", critical: true, description: "Sudden loss of vision, blurred or double vision" },
  { id: "dizziness", name: "Dizziness or loss of balance", group: "neurological", description: "Spinning feeling, unsteady, or trouble walking" },
  { id: "neck_stiffness", name: "Stiff neck", group: "neurological", description: "Painful to bend the head forward" },
  { id: "headache", name: "Headache", group: "neurological", description: "Pain in the head that came on gradually" },

  // Heart and circulation
  { id: "chest_pain", name: "Chest pain or pressure", group: "cardiovascular", critical: true, description: "Pain, pressure, squeezing or tightness in the chest" },
  { id: "severe_bleeding", name: "Severe bleeding", group: "cardiovascular", critical: true, description: "Blood spurting or flowing and not stopping with pressure" },
  { id: "arm_pain", name: "Pain in arm, jaw, neck or back", group: "cardiovascular", description: "Pain spreading to an arm, the jaw, neck or back" },
  { id: "fainting", name: "Fainting", group: "cardiovascular", description: "Passed out briefly and woke up" },
  { id: "palpitations", name: "Racing or irregular heartbeat", group: "cardiovascular", description: "Heart pounding, fluttering or skipping" },
  { id: "leg_swelling", name: "Painful swollen leg", group: "cardiovascular", description: "One calf or leg swollen, red, warm or painful" },

  // Breathing
  { id: "severe_breathing_difficulty", name: "Severe trouble breathing", group: "respiratory", critical: true, description: "Too breathless to speak in full sentences" },
  { id: "shortness_of_breath", name: "Short of breath", group: "respiratory", critical: true, description: "Struggling to breathe or cannot catch their breath" },
  { id: "blue_lips", name: "Blue or gray lips", group: "respiratory", critical: true, description: "Lips, tongue or fingertips turning blue or gray" },
  { id: "cough_blood", name: "Coughing up blood", group: "respiratory", critical: true, description: "More than a few streaks of blood, or any blood with breathlessness or chest pain" },
  { id: "wheezing", name: "Wheezing", group: "respiratory", description: "Whistling sound when breathing" },
  { id: "fast_deep_breathing", name: "Fast, deep breathing", group: "respiratory", description: "Breathing deeply and quickly while resting" },

  // Stomach and bowel
  { id: "severe_abdominal_pain", name: "Sudden severe belly pain", group: "gastrointestinal", critical: true, description: "Intense belly pain that came on suddenly" },
  { id: "vomiting_blood", name: "Vomiting blood", group: "gastrointestinal", critical: true, description: "Blood, or what looks like coffee grounds, in vomit" },
  { id: "abdominal_pain", name: "Belly pain", group: "gastrointestinal", description: "Pain or cramps in the belly" },
  { id: "black_stools", name: "Black, tarry stools", group: "gastrointestinal", description: "Black, sticky poo (not explained by iron tablets)" },
  { id: "nausea_vomiting", name: "Nausea or vomiting", group: "gastrointestinal", description: "Feeling sick or throwing up" },
  { id: "diarrhea", name: "Diarrhea", group: "gastrointestinal", description: "Loose, watery stools" },

  // Skin
  { id: "severe_allergic_reaction", name: "Swelling of face, lips or throat", group: "skin", critical: true, description: "Rapid swelling, often after food, a sting or a medicine" },
  { id: "severe_burn", name: "Serious burn", group: "skin", critical: true, description: "Large, deep, or on the face, hands, feet or genitals" },
  { id: "rash_not_fading", name: "Rash that does not fade under a glass", group: "skin", critical: true, description: "Spots or bruise-like rash that stays visible when a glass is pressed on it" },
  { id: "rash", name: "Hives or itchy rash", group: "skin", description: "Raised, itchy skin" },

  // General
  { id: "high_fever", name: "High fever", group: "general", description: "Temperature of 39 °C (102 °F) or higher" },
  { id: "fever", name: "Fever", group: "general", description: "Feels hot, temperature raised" },
  { id: "excessive_thirst", name: "Extreme thirst, passing lots of urine", group: "general", description: "Very thirsty and needing to pee much more than usual" },
  { id: "dehydration", name: "Signs of dehydration", group: "general", description: "Very little urine, dry mouth, dizzy when standing" },
  { id: "fatigue", name: "Unusual tiredness", group: "general", description: "Very weak or exhausted" },
];

const groups: WarningGroup[] = [
  {
    id: "unresponsive",
    name: "Unresponsive person",
    urgency: "emergency",
    callOn: ["unresponsive"],
    signs: [],
    about: "Someone who does not respond and is not breathing normally needs CPR straight away.",
    actions: [
      "Call {num} now and put the phone on speaker.",
      "Check breathing for no more than 10 seconds.",
      "Not breathing normally: start CPR. Push hard and fast in the center of the chest, 100 to 120 times a minute. Send someone for an AED.",
      "Breathing normally: put them in the recovery position and keep checking their breathing.",
    ],
    redFlags: ["No response to voice or touch", "Not breathing, or only gasping", "Blue or gray lips"],
    protocol: "cpr-2025",
  },
  {
    id: "bleeding",
    name: "Severe bleeding",
    urgency: "emergency",
    callOn: ["severe_bleeding"],
    signs: [],
    about: "Heavy bleeding can become life-threatening within minutes.",
    actions: [
      "Call {num} now.",
      "Press firmly on the wound with a clean cloth or your hands, and keep pressing.",
      "Do not lift the cloth to check. If blood soaks through, add more on top and keep pressing.",
      "If you have a tourniquet, use it straight away for life-threatening arm or leg bleeding. Do not wait to see if pressure works.",
    ],
    redFlags: ["Blood spurting or soaking through dressings", "Pale, cold, clammy skin", "Confusion or drowsiness"],
    protocol: "bleeding-control-2025",
  },
  {
    id: "stroke",
    name: "Stroke warning signs",
    urgency: "emergency",
    callOn: ["facial_drooping", "arm_weakness", "difficulty_speaking", "vision_changes", "confusion"],
    signs: ["facial_drooping", "arm_weakness", "difficulty_speaking", "vision_changes", "dizziness", "severe_headache", "confusion"],
    about: "A stroke happens when blood supply to part of the brain is cut off. Treatment works best the sooner it starts.",
    actions: [
      "Call {num} now. Say you think it is a stroke.",
      "Note the time the symptoms started, or when they were last seen well.",
      "Do not give food, drink or medicine, including aspirin.",
      "If they become unresponsive but are breathing, put them in the recovery position.",
    ],
    redFlags: [
      "Face drooping on one side",
      "Arm or leg weakness or numbness, especially on one side",
      "Slurred or confused speech",
      "Sudden loss of vision, balance, or a sudden severe headache",
    ],
    protocol: "stroke-befast-2025",
  },
  {
    id: "heart_attack",
    name: "Heart attack warning signs",
    urgency: "emergency",
    callOn: ["chest_pain"],
    signs: ["chest_pain", "arm_pain", "shortness_of_breath", "nausea_vomiting", "fainting", "dizziness"],
    about: "Chest pain can be a sign that blood flow to the heart is blocked. Do not wait to see if it passes.",
    actions: [
      "Call {num} now.",
      "Help them sit down and rest in the position they find most comfortable. Loosen tight clothing.",
      "Aspirin: adults only. 150 to 325 mg, chewed. Do not give it if they are allergic to aspirin, take blood thinners, or a stroke is possible. If unsure, ask the dispatcher.",
      "If they become unresponsive and are not breathing normally, start CPR and send for an AED.",
    ],
    redFlags: [
      "Chest pain, pressure or squeezing that lasts more than a few minutes or keeps coming back",
      "Pain spreading to the arm, jaw, neck or back",
      "Shortness of breath, cold sweat, nausea or light-headedness",
    ],
    protocol: "heart-attack-2025",
  },
  {
    id: "anaphylaxis",
    name: "Severe allergic reaction (anaphylaxis)",
    urgency: "emergency",
    callOn: ["severe_allergic_reaction"],
    signs: ["severe_allergic_reaction", "rash", "severe_breathing_difficulty", "shortness_of_breath", "wheezing", "fainting", "dizziness"],
    about: "A severe allergic reaction can close the airway and drop blood pressure quickly.",
    actions: [
      "Call {num} now. Say it is anaphylaxis.",
      "If they have an adrenaline (epinephrine) auto-injector, use it in the outer thigh straight away.",
      "Position: sit them up if breathing is hard. Lay them flat with legs raised if they feel faint. Do not let them stand or walk.",
      "If there is no improvement after 5 minutes and a second auto-injector is available, use it.",
    ],
    redFlags: [
      "Swelling of the tongue or throat, hoarse voice, trouble swallowing",
      "Trouble breathing, wheeze, or noisy breathing",
      "Feeling faint, collapse, pale and floppy (in children)",
    ],
    protocol: "anaphylaxis-2025",
  },
  {
    id: "asthma",
    name: "Severe breathing difficulty",
    urgency: "emergency",
    callOn: ["severe_breathing_difficulty", "shortness_of_breath", "blue_lips"],
    signs: ["severe_breathing_difficulty", "shortness_of_breath", "wheezing", "blue_lips"],
    about: "Breathing that is too hard to speak through is an emergency, whatever the cause.",
    actions: [
      "Call {num} now.",
      "Sit them upright and keep them calm. Do not lay them down.",
      "Help them use their reliever (usually blue) inhaler, with a spacer if they have one.",
    ],
    redFlags: [
      "Too breathless to speak, eat or sleep",
      "Blue or gray lips or fingertips",
      "Reliever inhaler not helping",
      "Drowsy, confused or exhausted",
    ],
    protocol: "respiratory-distress-2025",
  },
  {
    id: "seizure",
    name: "Seizure",
    urgency: "emergency",
    callOn: ["seizure"],
    signs: [],
    about: "Most seizures stop by themselves. Your job is to keep the person safe and time it.",
    actions: [
      "Move hard or sharp objects away and cushion their head.",
      "Do not hold them down and do not put anything in their mouth.",
      "Time the seizure. When it stops, put them in the recovery position.",
      "Call {num} unless you know they have epilepsy and this is their usual seizure. Always call if any red flag below applies.",
    ],
    redFlags: [
      "Seizure lasts more than 5 minutes, or another one starts",
      "First seizure ever",
      "Trouble breathing or not waking up afterwards",
      "Injured, in water, pregnant, or has diabetes",
    ],
    protocol: "seizure-2025",
  },
  {
    id: "headache",
    name: "Sudden severe headache",
    urgency: "emergency",
    callOn: ["severe_headache"],
    signs: ["severe_headache", "headache", "neck_stiffness", "confusion", "vision_changes"],
    about: "A sudden, explosive headache can be a sign of bleeding in the brain. It needs emergency care, not painkillers at home.",
    actions: [
      "Call {num} now if the headache came on suddenly and is the worst ever.",
      "Keep them lying still and quiet. Do not give food or drink.",
      "If they become unresponsive but are breathing, put them in the recovery position.",
    ],
    redFlags: [
      "Worst headache ever, reaching full strength within about a minute",
      "Headache with stiff neck, fever or a rash",
      "Headache after a head injury",
      "Headache with weakness, confusion, speech or vision problems",
    ],
  },
  {
    id: "meningitis",
    name: "Meningitis or sepsis warning signs",
    urgency: "emergency",
    callOn: ["rash_not_fading", "confusion"],
    signs: ["high_fever", "fever", "neck_stiffness", "severe_headache", "confusion", "rash_not_fading"],
    requires: ["neck_stiffness", "severe_headache", "confusion", "rash_not_fading"],
    about: "Meningitis and sepsis can get worse within hours. Do not wait for a rash to appear.",
    actions: [
      "Call {num} now, or go to the emergency department immediately.",
      "Say you are worried about meningitis or sepsis.",
    ],
    redFlags: [
      "Rash that does not fade when a glass is pressed against it",
      "Stiff neck or dislike of bright light",
      "Very drowsy, confused or hard to wake",
      "Cold hands and feet with a fever, or a seizure",
    ],
  },
  {
    id: "pulmonary_embolism",
    name: "Blood clot in the lung warning signs",
    urgency: "emergency",
    callOn: ["cough_blood"],
    signs: ["chest_pain", "shortness_of_breath", "severe_breathing_difficulty", "cough_blood", "fainting", "leg_swelling", "palpitations"],
    about: "A clot that travels to the lungs causes sudden breathlessness and chest pain.",
    actions: [
      "Call {num} now.",
      "Keep them still and sitting up.",
    ],
    redFlags: [
      "Sudden shortness of breath",
      "Chest pain that is worse when breathing in",
      "Coughing up blood",
      "A painful, swollen leg before the breathing problem",
    ],
  },
  {
    id: "internal_bleeding",
    name: "Bleeding in the gut warning signs",
    urgency: "emergency",
    callOn: ["vomiting_blood"],
    signs: ["vomiting_blood", "black_stools", "dizziness", "fainting", "abdominal_pain"],
    about: "Blood in vomit or black stools can mean bleeding in the stomach or bowel.",
    actions: [
      "Call {num} now if they are vomiting blood, feel faint, or look pale and clammy.",
      "Do not give food, drink or painkillers such as aspirin or ibuprofen.",
    ],
    redFlags: ["Vomiting blood or coffee-ground material", "Fainting or dizziness when standing", "Pale, cold, clammy skin"],
  },
  {
    id: "black_stools",
    name: "Black, tarry stools",
    urgency: "urgent",
    callOn: ["black_stools"],
    signs: [],
    about: "Black, sticky stools can be a sign of bleeding in the stomach. Iron tablets can also turn stools black.",
    actions: [
      "Get urgent medical advice today.",
      "Call {num} if they also have belly pain, feel faint or vomit blood.",
      "Do not give painkillers such as aspirin or ibuprofen.",
    ],
    redFlags: ["Belly pain", "Feeling faint or dizzy when standing", "Vomiting blood or coffee-ground material"],
  },
  {
    id: "severe_belly_pain",
    name: "Sudden severe belly pain",
    urgency: "emergency",
    callOn: ["severe_abdominal_pain"],
    signs: [],
    about: "Belly pain that starts suddenly and is severe needs emergency care.",
    actions: [
      "Call {num} now.",
      "Do not eat or drink anything.",
      "Do not drive yourself to hospital.",
    ],
    redFlags: [
      "Hard, rigid belly, or pain spreading across the whole belly",
      "Vomiting blood or black stools",
      "Feeling faint, or pale, cold, clammy skin",
    ],
  },
  {
    id: "appendicitis",
    name: "Appendicitis warning signs",
    urgency: "urgent",
    signs: ["severe_abdominal_pain", "abdominal_pain", "nausea_vomiting", "fever"],
    about: "Belly pain with vomiting and fever needs to be checked by a doctor the same day.",
    actions: [
      "Do not eat or drink anything.",
      "Seek urgent care now: an emergency department or urgent care clinic.",
      "Call {num} if the pain is severe, spreading, or they are very unwell.",
    ],
    redFlags: [
      "Confusion, blotchy or paler than usual skin, or difficulty breathing",
      "Pain worse when moving, coughing or pressing on the belly",
      "Pain spreading across the whole belly, or a hard, rigid belly",
    ],
  },
  {
    id: "dka",
    name: "High blood sugar emergency (diabetic ketoacidosis)",
    urgency: "emergency",
    signs: ["excessive_thirst", "fast_deep_breathing", "nausea_vomiting", "abdominal_pain", "confusion", "fatigue", "dehydration"],
    requires: ["excessive_thirst", "fast_deep_breathing"],
    about: "Happens mostly in people with diabetes, sometimes before diabetes has been diagnosed.",
    actions: [
      "Call {num} if they are vomiting, breathing fast and deep, confused or drowsy.",
      "If they have diabetes and a meter, check blood sugar and ketones and follow their care plan.",
      "Tell responders they have, or may have, diabetes.",
    ],
    redFlags: [
      "Fast, deep breathing",
      "Fruity-smelling breath",
      "Vomiting and unable to keep fluids down",
      "Confusion or drowsiness",
    ],
    protocol: "diabetic-emergency-2025",
  },
  {
    id: "burn",
    name: "Serious burn",
    urgency: "emergency",
    callOn: ["severe_burn"],
    signs: [],
    about: "Cooling the burn quickly limits the damage.",
    actions: [
      "Call {num} or go to the emergency department.",
      "Cool the burn under cool running water for 20 minutes.",
      "Remove clothing and jewelry near the burn, unless stuck to the skin.",
      "Cover loosely with cling film or a clean non-fluffy cloth. Keep the person warm.",
      "Do not use ice, creams, butter or toothpaste.",
    ],
    redFlags: [
      "Large or deep burn, or white, charred or painless skin",
      "Burn on the face, hands, feet, genitals or across a joint",
      "Chemical or electrical burn, or they breathed in smoke",
      "The person is a young child or an older adult",
    ],
    protocol: "burns-2025",
  },
  {
    id: "fever",
    name: "Fever",
    urgency: "non-urgent",
    callOn: ["fever", "high_fever"],
    signs: [],
    about: "A raised temperature is usually the body fighting an infection and often gets better within a few days.",
    actions: [
      "Rest and drink plenty of fluids.",
      "Paracetamol or ibuprofen can ease discomfort. Follow the dose on the pack.",
      "Get medical advice today if the fever lasts more than 3 days, they feel very unwell or have a weak immune system, or it is a baby under 3 months with a temperature of 38 °C or higher.",
    ],
    redFlags: [
      "Confused, very drowsy or hard to wake",
      "Rash that does not fade when a glass is pressed on it",
      "Stiff neck, or pain when looking at bright lights",
      "Difficulty breathing, or blue, gray, pale or blotchy skin or lips",
      "A seizure",
    ],
  },
  {
    id: "headache_common",
    name: "Headache",
    urgency: "non-urgent",
    callOn: ["headache"],
    signs: [],
    about: "Most headaches are not serious and get better with rest, fluids and simple painkillers.",
    actions: [
      "Rest, drink fluids and try paracetamol or ibuprofen. Follow the dose on the pack.",
      "Get medical advice today if it keeps getting worse, does not improve with painkillers, comes with vomiting, or keeps coming back.",
    ],
    redFlags: [
      "Sudden, severe headache, the worst ever",
      "Headache after a head injury",
      "Weakness, confusion, slurred speech or vision loss",
      "Stiff neck, fever or a rash that does not fade",
    ],
  },
  {
    id: "gastro",
    name: "Vomiting and diarrhea",
    urgency: "non-urgent",
    signs: ["diarrhea", "nausea_vomiting", "abdominal_pain", "fever", "dehydration"],
    about: "Usually a stomach bug that gets better by itself. The main risk is dehydration.",
    actions: [
      "Drink small, frequent sips of water or oral rehydration solution.",
      "Rest. Eat when you feel able to.",
      "Wash hands often to avoid spreading it.",
      "Get medical advice today if signs of dehydration do not improve, they cannot keep fluids down, there is blood in diarrhea, vomiting lasts over 2 days or diarrhea over 7 days, or it is a baby under 12 months.",
    ],
    redFlags: [
      "Vomiting blood, vomit like coffee grounds, or green vomit",
      "Sudden, severe belly pain or a sudden, severe headache",
      "Stiff neck and pain when looking at bright lights",
      "Confused, or blue, gray, pale or blotchy skin or lips",
    ],
  },
];

const groupOrder: Group[] = ["neurological", "cardiovascular", "respiratory", "gastrointestinal", "skin", "general"];
const groupLabelKey: Record<Group, string> = {
  neurological: "symptoms.bodyParts.neurological",
  cardiovascular: "symptoms.bodyParts.cardiovascular",
  respiratory: "symptoms.bodyParts.respiratory",
  gastrointestinal: "symptoms.bodyParts.gastrointestinal",
  skin: "symptoms.bodyParts.skin",
  general: "symptoms.bodyParts.general",
};
const urgencyRank: Record<Urgency, number> = { emergency: 0, urgent: 1, "non-urgent": 2 };
const byId = new Map(symptoms.map((s) => [s.id, s]));

function matches(g: WarningGroup, selected: Set<string>) {
  if (g.callOn?.some((id) => selected.has(id))) return true;
  if (g.requires && !g.requires.some((id) => selected.has(id))) return false;
  return g.signs.filter((id) => selected.has(id)).length >= 2;
}

export default function SymptomChecker() {
  const { t } = useTranslation();
  const tx = useTx();
  const cname = useCountryName();
  const country = useCountry();
  const num = country.nums[0].number;
  const tel = `tel:${num.replace(/[\s-]/g, "")}`;
  const fill = (s: string) => s.split("{num}").join(num);

  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [showResults, setShowResults] = useState(false);

  const criticalPicked = useMemo(() => symptoms.filter((s) => s.critical && selected.has(s.id)), [selected]);
  const results = useMemo(() => {
    return groups
      .filter((g) => matches(g, selected))
      .sort((a, b) => {
        if (urgencyRank[a.urgency] !== urgencyRank[b.urgency]) return urgencyRank[a.urgency] - urgencyRank[b.urgency];
        const n = (g: WarningGroup) => new Set([...(g.callOn ?? []), ...g.signs].filter((id) => selected.has(id))).size;
        return n(b) - n(a);
      });
  }, [selected]);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };
  const reset = () => { setSelected(new Set()); setShowResults(false); };

  const urgencyLabel = (u: Urgency) =>
    u === "emergency" ? t("symptoms.urgency.emergency", "Seek care immediately")
      : u === "urgent" ? t("symptoms.urgency.urgent", "Seek care soon")
        : t("symptoms.urgency.nonUrgent", "Self-care may be appropriate");
  const urgencyClass = (u: Urgency) =>
    u === "emergency" ? "bg-primary text-primary-foreground" : u === "urgent" ? "bg-amber-400 text-black" : "bg-muted text-foreground";

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{t("v2.symEyebrow", "Warning signs, not a diagnosis")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        {t("nav.symptoms", "Symptom checker")}
      </h1>
      <p className="fade-in mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "200ms" } as CSSProperties}>
        {t("v2.symLead", "Tick what you notice. You will see the warning signs to act on and what to do next.")}
      </p>

      {/* disclaimer: always visible */}
      <div className="fade-in mt-8 flex items-start gap-4 rounded-2xl border border-border bg-card p-5 max-w-3xl" style={{ "--d": "300ms" } as CSSProperties}>
        <Info className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
        <p className="text-sm">
          <b className="font-semibold">{t("v2.symNotDiagnosis", "This is not a diagnosis.")}</b>{" "}
          {t("v2.symDisclaimer", "It cannot tell you what is wrong. It only points to warning signs that need action. When in doubt, call {{num}}.", { num })}
        </p>
      </div>

      {/* call now: shown as soon as any critical symptom is ticked */}
      {criticalPicked.length > 0 && (
        <div role="alert" className="fade-in sticky top-[72px] z-30 mt-6 rounded-[2rem] bg-primary text-primary-foreground p-6 md:p-8 shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.8)]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="min-w-0">
              <p className="eyebrow opacity-90 flex items-center gap-2"><ShieldAlert className="w-4 h-4" />{t("v2.symCallNowEyebrow", "Emergency warning sign")}</p>
              <p className="font-display font-extrabold uppercase text-[clamp(32px,5vw,64px)] leading-[0.95] mt-2">
                {t("v2.symCallNow", "Call {{num}} now", { num })}
              </p>
              <p className="mt-2 opacity-90 text-sm">{criticalPicked.map((s) => tx(s.name)).join(" · ")}</p>
            </div>
            <a href={tel} className="press sonar shrink-0 w-20 h-20 rounded-full bg-white text-primary grid place-items-center">
              <Phone className="w-8 h-8" />
              <span className="sr-only">{t("v2.symCallNow", "Call {{num}} now", { num })}</span>
            </a>
          </div>
        </div>
      )}

      {!showResults ? (
        <div className="mt-10">
          <h2 className="font-display font-bold text-3xl md:text-4xl">{t("symptoms.selectSymptoms", "Select your symptoms")}</h2>
          <div className="mt-6 grid gap-8">
            {groupOrder.map((g, gi) => (
              <div key={g} className="fade-in" style={{ "--d": `${350 + gi * 60}ms` } as CSSProperties}>
                <h3 className="eyebrow text-muted-foreground mb-3">{t(groupLabelKey[g])}</h3>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {symptoms.filter((s) => s.group === g).map((s) => {
                    const on = selected.has(s.id);
                    return (
                      <button key={s.id} type="button" aria-pressed={on} onClick={() => toggle(s.id)}
                        className={`press text-left flex items-start gap-3 rounded-2xl border p-4 transition-colors ${on ? (s.critical ? "border-primary bg-primary/10" : "border-foreground bg-muted") : "border-border bg-card hover:border-foreground"}`}>
                        <span className={`mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full border ${on ? "bg-foreground border-foreground text-background" : "border-border"}`}>
                          {on && <Check className="w-3 h-3" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-2">
                            <span className="font-semibold leading-snug">{tx(s.name)}</span>
                            {s.critical && <span className="shrink-0 rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide">{t("v2.symCallTag", "Call now")}</span>}
                          </span>
                          <span className="block text-sm text-muted-foreground mt-1">{tx(s.description)}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="sticky bottom-[92px] xl:bottom-0 z-20 mt-8 -mx-5 px-5 py-3 bg-background/90 backdrop-blur-xl border-t border-border flex flex-wrap gap-2 justify-start xl:justify-end xl:pr-24">
            <button type="button" onClick={reset} disabled={selected.size === 0}
              className="press h-12 px-5 rounded-full border border-border bg-card font-semibold disabled:opacity-50 inline-flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />{t("symptoms.clearAll", "Clear all")}
            </button>
            <button type="button" onClick={() => { setShowResults(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} disabled={selected.size === 0}
              className="press h-12 px-6 rounded-full bg-foreground text-background font-semibold disabled:opacity-50">
              {t("v2.symShowSigns", "Show warning signs")} {selected.size > 0 && <span className="tnum">({selected.size})</span>}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10">
          <h2 className="font-display font-bold text-3xl md:text-4xl">{t("v2.symResultsTitle", "Warning signs to act on")}</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">{t("v2.symResultsNote", "These are groups of warning signs that match what you ticked. They are not diagnoses and are not ranked by likelihood. Follow the most urgent one.")}</p>

          {results.length > 0 ? (
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {results.map((g, i) => {
                const picked = [...new Set([...(g.callOn ?? []), ...g.signs])].filter((id) => selected.has(id));
                return (
                  <article key={g.id} className="fade-in rounded-2xl border border-border bg-card overflow-hidden flex flex-col" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
                    <header className="p-5 md:p-6">
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${urgencyClass(g.urgency)}`}>{urgencyLabel(g.urgency)}</span>
                      <h3 className="font-display font-bold text-2xl md:text-3xl leading-tight mt-3">{tx(g.name)}</h3>
                      <p className="mt-2 text-muted-foreground">{tx(g.about)}</p>
                    </header>

                    <div className="mx-5 md:mx-6 rounded-2xl border-2 border-primary bg-primary/5 p-4 md:p-5">
                      <p className="flex items-center gap-2 font-display font-bold uppercase text-primary">
                        <AlertTriangle className="w-5 h-5" />{t("v2.symRedFlags", "Red flags: call {{num}} if you see", { num })}
                      </p>
                      <ul className="mt-3 grid gap-2">
                        {g.redFlags.map((f) => (
                          <li key={f} className="flex items-start gap-2 font-medium"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />{fill(tx(f))}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 md:p-6">
                      <p className="eyebrow text-muted-foreground">{t("v2.symWhatToDo", "What to do")}</p>
                      <ol className="mt-3 grid gap-2">
                        {g.actions.map((a, ai) => (
                          <li key={ai} className="flex items-start gap-3">
                            <span className="grid place-items-center w-6 h-6 shrink-0 rounded-full bg-foreground text-background text-xs font-bold tnum">{ai + 1}</span>
                            <span>{fill(tx(a))}</span>
                          </li>
                        ))}
                      </ol>
                      {picked.length > 0 && (
                        <div className="mt-5">
                          <p className="text-xs text-muted-foreground">{t("v2.symYouTicked", "You ticked")}</p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {picked.map((id) => <span key={id} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{tx(byId.get(id)?.name)}</span>)}
                          </div>
                        </div>
                      )}
                    </div>

                    <footer className="mt-auto flex flex-wrap gap-2 p-5 md:p-6 pt-0">
                      {g.urgency === "emergency" && (
                        <a href={tel} className="press inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground font-semibold">
                          <Phone className="w-4 h-4" />{t("v2.symCall", "Call {{num}}", { num })}
                        </a>
                      )}
                      {g.protocol && (
                        <Link href={`/emergency/${g.protocol}`} className="press inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border font-semibold hover:border-foreground transition-colors">
                          {t("v2.symOpenProtocol", "Step-by-step first aid")}<ArrowUpRight className="w-4 h-4" />
                        </Link>
                      )}
                    </footer>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-border bg-card p-6 md:p-8 max-w-3xl">
              <p className="font-semibold">{t("v2.symNoMatch", "None of our warning-sign groups match what you ticked.")}</p>
              <p className="mt-2 text-muted-foreground">{t("v2.symNoMatchAdvice", "That does not mean you are fine. If you are worried, see a doctor. If it feels serious or is getting worse, call {{num}}.", { num })}</p>
            </div>
          )}

          <button type="button" onClick={reset} className="press mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border bg-card font-semibold hover:border-foreground transition-colors">
            <RotateCcw className="w-4 h-4" />{t("symptoms.checkDifferent", "Check different symptoms")}
          </button>
        </div>
      )}

      <div className="mt-16 rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-display font-bold text-xl">{t("v2.symFooterTitle", "When in doubt, call.")}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("v2.symFooterBody", "This tool cannot examine anyone and can miss serious problems. Emergency number for {{country}}: {{num}}.", { country: cname(country), num })}
          </p>
        </div>
        <a href={tel} className="press inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-semibold">
          <Phone className="w-4 h-4" /><span className="tnum">{num}</span>
        </a>
      </div>
    </section>
  );
}
