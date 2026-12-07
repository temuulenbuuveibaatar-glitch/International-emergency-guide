import { extraProtocols } from "./protocolsExtra";
// Emergency first-aid protocols. Step-by-step content lives in pages/ProtocolDetail.tsx.
export const emergencyProtocols = [
  // Cardiac Emergencies
  {
    id: "cpr-2025",
    title: "CPR (AHA 2025 Guidelines)",
    description: "High-quality CPR for adults, with hands-only CPR for untrained bystanders",
    category: "cardiac",
    estimatedTime: "Until EMS arrives"
  },
  {
    id: "heart-attack-2025",
    title: "Acute Coronary Syndrome Protocol",
    description: "Recognising a heart attack, calling an ambulance, and when aspirin is safe to give",
    category: "cardiac",
    estimatedTime: "5-15 minutes"
  },
  
  // Airway Emergencies
  {
    id: "choking-2025",
    title: "Choking Response (Updated Protocol)",
    description: "Back blows first approach, abdominal thrusts, and continuous chest compressions for unconscious victims",
    category: "airway",
    estimatedTime: "2-5 minutes"
  },
  {
    id: "respiratory-distress-2025",
    title: "Respiratory Emergency Protocol",
    description: "Severe breathing difficulty and asthma: positioning, helping with the person's own inhaler, and when to call",
    category: "respiratory",
    estimatedTime: "Ongoing"
  },

  // Trauma
  {
    id: "bleeding-control-2025",
    title: "Hemorrhage Control (Stop the Bleed)",
    description: "Firm direct pressure, wound packing for deep wounds, and tourniquets for life-threatening limb bleeding",
    category: "trauma",
    estimatedTime: "1-3 minutes"
  },
  {
    id: "trauma-assessment-2025",
    title: "Primary Trauma Survey (ABCDE)",
    description: "Checking an injured person in order: Airway, Breathing, Circulation, Disability, Exposure",
    category: "trauma",
    estimatedTime: "5-10 minutes"
  },
  {
    id: "burns-2025",
    title: "Burn Management Protocol",
    description: "Cooling with running water, covering the burn, and when to get medical help",
    category: "trauma",
    estimatedTime: "5-15 minutes"
  },
  {
    id: "fractures-2025",
    title: "Fracture Stabilization Protocol",
    description: "Supporting the injury, checking circulation, and getting safely to care",
    category: "orthopedic",
    estimatedTime: "10-20 minutes"
  },
  {
    id: "spinal-injury-2025",
    title: "Spinal Injury Management",
    description: "Keeping the head and neck still, when to move someone, and what to watch for",
    category: "trauma",
    estimatedTime: "15-30 minutes"
  },
  {
    id: "head-injury-2025",
    title: "Traumatic Brain Injury Protocol",
    description: "Danger signs after a head injury, protecting the neck, and what to watch for afterwards",
    category: "neurological",
    estimatedTime: "Ongoing"
  },

  // Neurological Emergencies
  {
    id: "stroke-befast-2025",
    title: "Stroke Assessment (BE-FAST)",
    description: "Balance, Eyes, Face, Arms, Speech, Time - enhanced stroke recognition protocol",
    category: "neurological",
    estimatedTime: "2-5 minutes"
  },
  {
    id: "seizure-2025",
    title: "Seizure & Status Epilepticus",
    description: "Keeping someone safe during a seizure, when to call for help, and care afterwards",
    category: "neurological",
    estimatedTime: "Variable"
  },

  // Allergic & Anaphylaxis
  {
    id: "anaphylaxis-2025",
    title: "Anaphylaxis Management",
    description: "Using the person's adrenaline auto-injector, positioning, and watching for a second reaction",
    category: "allergic",
    estimatedTime: "5-30 minutes"
  },

  // Environmental Emergencies
  {
    id: "hypothermia-2025",
    title: "Hypothermia Management",
    description: "Gentle handling, gradual rewarming, and getting medical help",
    category: "environmental",
    estimatedTime: "1-6 hours"
  },
  {
    id: "heat-illness-2025",
    title: "Heat-Related Illness Protocol",
    description: "Telling heat exhaustion from heatstroke, and cooling fast with cold water",
    category: "environmental",
    estimatedTime: "15-60 minutes"
  },
  {
    id: "drowning-2025",
    title: "Drowning & Water Rescue",
    description: "Water rescue safety, rescue breaths and CPR, and keeping warm",
    category: "environmental",
    estimatedTime: "Variable"
  },

  // Metabolic & Endocrine
  {
    id: "diabetic-emergency-2025",
    title: "Diabetic Emergency Protocol",
    description: "Recognising low and high blood sugar, giving sugar when it is safe, and when to call",
    category: "metabolic",
    estimatedTime: "10-30 minutes"
  },

  // Toxicological Emergencies
  {
    id: "overdose-naloxone-2025",
    title: "Opioid Overdose & Naloxone",
    description: "Recognising an opioid overdose, starting CPR, and giving naloxone if available",
    category: "toxicological",
    estimatedTime: "Variable"
  },
  {
    id: "poisoning-2025",
    title: "Poisoning & Decontamination",
    description: "What to do first, who to call for poison advice, and what not to do",
    category: "toxicological",
    estimatedTime: "Variable"
  },

  // Shock Management
  {
    id: "shock-2025",
    title: "Shock Recognition & Management",
    description: "Recognising shock, stopping bleeding, positioning, and keeping warm",
    category: "critical",
    estimatedTime: "Ongoing"
  },

  // Pediatric Emergencies
  {
    id: "pediatric-emergencies-2025",
    title: "Pediatric Emergency Protocols",
    description: "How children differ: quick assessment, airway position, and keeping the family calm",
    category: "pediatric",
    estimatedTime: "Variable"
  },
  {
    id: "childbirth-2025",
    title: "Emergency Childbirth",
    description: "Helping with an unplanned birth until help arrives, and caring for the newborn",
    category: "obstetric",
    estimatedTime: "Variable"
  },

  // Psychiatric Emergencies
  {
    id: "mental-health-2025",
    title: "Mental Health Crisis Intervention",
    description: "Staying safe, calm conversation, asking about suicide, and getting help",
    category: "psychiatric",
    estimatedTime: "Variable"
  },

  // Special Circumstances
  {
    id: "electrical-injury-2025",
    title: "Electrical Injury Protocol",
    description: "Making the scene safe, CPR if needed, and burn care after an electric shock",
    category: "trauma",
    estimatedTime: "Variable"
  },
  {
    id: "eye-injury-2025",
    title: "Eye Injury Management",
    description: "Chemical burns, foreign bodies, and penetrating eye injury protocols",
    category: "trauma",
    estimatedTime: "5-15 minutes"
  },
  {
    id: "dental-emergency-2025",
    title: "Dental Emergency Protocol",
    description: "Tooth avulsion, fractures, and oral bleeding management",
    category: "dental",
    estimatedTime: "5-20 minutes"
  },
  {
    id: "animal-bites-2025",
    title: "Animal Bite Management",
    description: "Wound care, rabies risk assessment, and infection prevention",
    category: "trauma",
    estimatedTime: "10-30 minutes"
  },

  // Fire Safety
  {
    id: "fire-emergency-2025",
    title: "Fire Emergency Response",
    description: "RACE protocol (Rescue, Alert, Confine, Extinguish) and evacuation procedures",
    category: "fire",
    estimatedTime: "Variable"
  },
  {
    id: "fire-safety-equipment-2025",
    title: "Fire Safety Equipment Use",
    description: "Fire extinguisher types, sprinkler systems, and emergency evacuation equipment",
    category: "fire",
    estimatedTime: "Variable"
  },
  ...extraProtocols,
];
